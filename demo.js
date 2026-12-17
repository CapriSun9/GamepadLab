import {emptySweep,recordSweepSample,summarizeSweep,summarizeRest,hasMappedSticks,observeButtons} from './index.js';

const el=id=>document.getElementById(id);
let fr=navigator.language.startsWith('fr');
const tr=(en,french)=>fr?french:en;
const panels=[0,1].map(()=>{
  const panel=document.createElement('article');
  panel.innerHTML='<b></b><canvas width="320" height="320"></canvas><output></output>';
  document.querySelector('section').append(panel);
  return panel;
});
let device, sweeps, keys, rest, start, samples;
function clear(){
  sweeps=[emptySweep(),emptySweep()];
  keys=[]; rest=null; start=null; samples=[];
}
clear();
el('reset').onclick=clear;
el('lang').onclick=()=>{fr=!fr; document.documentElement.lang=fr?'fr':'en';};
el('capture').onclick=()=>{samples=[];rest=null;start=performance.now();};
addEventListener('gamepaddisconnected',()=>{device=null;clear();});
document.addEventListener('visibilitychange',()=>{start=null;});
function plot(panel,sweep,x,y){
  const c=panel.querySelector('canvas').getContext('2d');
  c.clearRect(0,0,320,320);
  c.strokeStyle='#506068'; c.beginPath();
  c.moveTo(12,160);c.lineTo(308,160);c.moveTo(160,12);c.lineTo(160,308);c.stroke();
  function dot(a,b,r,color){
    c.beginPath();c.arc(160+a*136,160+b*136,r,0,2*Math.PI);
    if(color){c.fillStyle=color;c.fill();}else c.stroke();
  }
  dot(0,0,136);
  for(const point of sweep) if(point) dot(point.x,point.y,3,'#caff80');
  if(x!=null) dot(x,y,7,'#81ceff');
}
function frame(now){
  let pad;
  try {pad=Array.from(navigator.getGamepads()).find(hasMappedSticks);}
  catch {el('device').textContent=tr('Gamepad API unavailable','API Gamepad indisponible');el('capture').disabled=true;return;}
  const id=pad && pad.index+' '+pad.id;
  if(device!==id){clear();device=id;}
  el('device').textContent=pad?.id||tr('Connect a standard controller and press a button.','Branche une manette standard et appuie sur un bouton.');
  el('lang').textContent=fr?'EN':'FR';
  el('help').textContent=tr('Release both sticks to measure drift. Then roll each stick along the rim and press and release each button.','Relâche les sticks pour mesurer la dérive. Fais ensuite un tour complet sur chaque bord et teste tous les boutons.');
  if(pad){
    keys=observeButtons(keys,pad.buttons);
    if(start!==null){
      samples.push(pad.axes.slice(0,4));
      if(now-start>=2000){rest=summarizeRest(samples);start=null;}
    }
  }
  el('capture').disabled=!pad||start!==null;
  el('capture').textContent=start!==null?tr('Sampling…','Mesure…'):tr('Measure drift · 2 s','Mesurer la dérive · 2 s');
  el('reset').textContent=tr('Reset','Effacer');
  const pct=n=>n==null?'—':n.toFixed(1)+'%';
  panels.forEach((panel,i)=>{
    const x=pad?.axes[2*i],y=pad?.axes[2*i+1];
    if(pad && start===null) sweeps[i]=recordSweepSample(sweeps[i],x,y);
    plot(panel,sweeps[i],x,y);
    const {coverage,error}=summarizeSweep(sweeps[i]);
    panel.querySelector('b').textContent=i?tr('Right','Droit'):tr('Left','Gauche');
    panel.querySelector('output').textContent=[
      tr('Offset','Décalage')+'  '+pct(rest?rest[i].offset*100:null),
      tr('Coverage','Couverture')+'  '+coverage+'%',
      tr('Radial error','Erreur radiale')+'  '+pct(error)
    ].join('\n');
  });
  el('keys').textContent=pad?tr('Buttons','Boutons')+'  '+Array.from(pad.buttons,(b,i)=>i+(b.pressed?'●':keys[i]===2?'✓':'○')).join('  '):'';
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

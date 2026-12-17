export const stickNames = ['Stick gauche', 'Stick droit'];
export const restLimit = 0.05;
export const motionLimit = 0.075;

export function hasMappedSticks(pad) {
  return pad?.mapping === 'standard' && pad.axes?.length >= 4 &&
    pad.axes.slice(0, 4).every(Number.isFinite);
}

export function summarizeRest(samples) {
  if (!Array.isArray(samples) || !samples.length ||
      !samples.every(axes => hasMappedSticks({mapping:'standard', axes}))) {
    throw new TypeError('Expected one or more samples with four finite axes');
  }
  return stickNames.map((name, side) => {
    const start = side * 2;
    const x = samples.map(sample => sample[start]);
    const y = samples.map(sample => sample[start + 1]);
    const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
    const range = values => values.reduce((a,b) => Math.max(a,b)) - values.reduce((a,b) => Math.min(a,b));
    const center = [mean(x), mean(y)];
    return {
      name, center,
      offset: Math.hypot(...center),
      peak: x.reduce((peak, value, i) => Math.max(peak, Math.hypot(value, y[i])), 0),
      motion: Math.max(range(x), range(y)),
    };
  });
}

export function correctCenter(pad, center) {
  if (!center || !hasMappedSticks(pad)) return pad;
  if (center.length !== 4 || !Array.from(center).every(v => Number.isFinite(v) && Math.abs(v) < 1)) {
    throw new RangeError('Expected four center coordinates strictly between -1 and 1');
  }
  return {
    ...pad, mapping: pad.mapping, buttons: pad.buttons, id: pad.id, index: pad.index,
    axes: pad.axes.map((value, index) => {
      if (index >= 4) return value;
      const shifted = value - center[index];
      const range = shifted < 0 ? 1 + center[index] : 1 - center[index];
      return Math.max(-1, Math.min(1, shifted / range));
    }),
  };
}

export function observeButtons(previous, buttons) {
  let next = previous;
  buttons.forEach((button, index) => {
    if (!button) return;
    const active = button.pressed || button.value >= 0.5;
    const state = previous[index] ?? 0;
    const after = active && state === 0 ? 1 : !active && state === 1 ? 2 : state;
    if (after === state) return;
    if (next === previous) next = [...previous];
    next[index] = after;
  });
  return next;
}

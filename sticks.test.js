import test from 'node:test';
import assert from 'node:assert/strict';
import {summarizeRest, hasMappedSticks, correctCenter, observeButtons} from './index.js';

test('rejects empty or incomplete captures', () => {
  for (const input of [[],[[1]],[[0,0,0,NaN]]]) assert.throws(()=>summarizeRest(input),TypeError);
  assert.equal(hasMappedSticks({mapping:'standard'}),false);
});
test('separates steady offset from peak and motion', () => {
  const [left,right]=summarizeRest([[.03,.04,-1,0],[.03,.04,1,0]]);
  assert.equal(left.offset,.05);
  assert.equal(right.motion,2);
  assert.equal(right.offset,0);
  assert.equal(right.peak,1);
});
test('preserves axis endpoints, extra axes and original reading', () => {
  const pad={mapping:'standard',axes:[1,-1,.1,-.2,.3]};
  assert.deepEqual(correctCenter(pad,[.3,.4,.1,-.2]).axes,[1,-1,0,0,.3]);
  assert.equal(pad.axes[2],.1);
  assert.throws(()=>correctCenter(pad,[1,0,0,0]),RangeError);
});
test('requires a press followed by release', () => {
  const down=observeButtons([],[{value:.5}]);
  assert.deepEqual(observeButtons(down,[{value:0}]),[2]);
  assert.deepEqual(down,[1]);
});

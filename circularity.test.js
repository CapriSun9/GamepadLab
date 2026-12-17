import test from 'node:test';
import assert from 'node:assert/strict';
import { emptySweep, recordSweepSample, SECTOR_COUNT, summarizeSweep } from './circularity.js';

function sweep(radius) {
  let samples = emptySweep();
  for (let index = 0; index < SECTOR_COUNT; index++) {
    const angle = index * 2 * Math.PI / SECTOR_COUNT;
    samples = recordSweepSample(samples, Math.cos(angle) * radius, Math.sin(angle) * radius);
  }
  return samples;
}

test('a full circle measures the radial error without rounding the original readings', () => {
  const ideal = summarizeSweep(sweep(1));
  assert.equal(ideal.coverage, 100);
  assert.ok(ideal.error < 1e-10);
  assert.ok(Math.abs(summarizeSweep(sweep(0.8)).error - 20) < 1e-10);
});

test('samples close to the centre and incomplete sweeps do not generate an error score', () => {
  const empty = emptySweep();
  assert.strictEqual(recordSweepSample(empty, 0.2, 0), empty);
  const measured = recordSweepSample(empty, 1, 0);
  assert.strictEqual(recordSweepSample(measured, 0.8, 0), measured);
  assert.deepEqual(summarizeSweep(measured), { coverage: 3, error: null });
});

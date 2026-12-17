export const SECTOR_COUNT = 36;
export const emptySweep = () => Array(SECTOR_COUNT).fill(null);

export function recordSweepSample(samples, x, y) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return samples;
  const radius = Math.hypot(x, y);
  if (radius < 0.38 || radius > 1.45) return samples;
  const angle = (Math.atan2(y, x) + 2 * Math.PI) % (2 * Math.PI);
  const sector = Math.round(angle / (2 * Math.PI) * SECTOR_COUNT) % SECTOR_COUNT;
  if (samples[sector]?.radius >= radius) return samples;
  const next = [...samples];
  next[sector] = { radius, x, y };
  return next;
}

export function summarizeSweep(samples) {
  const measured = samples.filter(Boolean);
  const coverage = Math.round(measured.length / SECTOR_COUNT * 100);
  const error = measured.length === SECTOR_COUNT
    ? measured.reduce((total, sample) => total + Math.abs(sample.radius - 1), 0) / SECTOR_COUNT * 100
    : null;
  return { coverage, error };
}

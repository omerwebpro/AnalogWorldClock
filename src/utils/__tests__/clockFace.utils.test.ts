import { getTickMetrics } from '../clockFace.utils';

describe('clockFace.utils', () => {
  const size = 200;
  const radius = size / 2;
  const borderWidth = 3;

  it('returns tick metrics for index 0 (12 o\'clock)', () => {
    const result = getTickMetrics(0, size, radius, borderWidth);
    expect(result).toMatchObject({
      tickLength: size * 0.03,
      tickWidth: 3,
    });
    expect(typeof result.angle).toBe('number');
    expect(typeof result.x).toBe('number');
    expect(typeof result.y).toBe('number');
  });

  it('returns minor tick for non-major index', () => {
    const result = getTickMetrics(1, size, radius, borderWidth);
    expect(result.tickWidth).toBe(1.5);
    expect(result.tickLength).toBe(size * 0.02);
  });

  it('returns major tick every 5 indices', () => {
    expect(getTickMetrics(5, size, radius, borderWidth).tickWidth).toBe(3);
    expect(getTickMetrics(10, size, radius, borderWidth).tickWidth).toBe(3);
  });
});

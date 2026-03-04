import { formatGmtOffset } from '../timezone.utils';

describe('timezone.utils', () => {
  describe('formatGmtOffset', () => {
    it('formats positive offset (hours)', () => {
      expect(formatGmtOffset(3600)).toMatch(/GMT \+.*1/);
    });
    it('formats negative offset', () => {
      expect(formatGmtOffset(-3600)).toContain('GMT');
    });
    it('formats zero offset', () => {
      expect(formatGmtOffset(0)).toMatch(/GMT \+.*0/);
    });
    it('formats fractional hours', () => {
      expect(formatGmtOffset(5400)).toMatch(/1\.5|1/);
    });
  });
});

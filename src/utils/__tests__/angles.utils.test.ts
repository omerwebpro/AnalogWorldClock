import { getHourAngle, getMinuteAngle, getSecondAngle } from '../angles.utils';

describe('angles.utils', () => {
  describe('getHourAngle', () => {
    it('returns 0 for 0 (12 o’clock)', () => {
      expect(getHourAngle(0, 0)).toBe(0);
    });
    it('returns 90 for 3:00', () => {
      expect(getHourAngle(3, 0)).toBe(90);
    });
    it('includes minute offset', () => {
      expect(getHourAngle(0, 60)).toBe(30);
    });
  });

  describe('getMinuteAngle', () => {
    it('returns 0 for 0 minutes 0 seconds', () => {
      expect(getMinuteAngle(0, 0)).toBe(0);
    });
    it('returns 90 for 15 minutes', () => {
      expect(getMinuteAngle(15, 0)).toBe(90);
    });
    it('includes second offset', () => {
      expect(getMinuteAngle(0, 30)).toBe(3);
    });
  });

  describe('getSecondAngle', () => {
    it('returns 0 for 0 seconds', () => {
      expect(getSecondAngle(0)).toBe(0);
    });
    it('returns 90 for 15 seconds', () => {
      expect(getSecondAngle(15)).toBe(90);
    });
  });
});

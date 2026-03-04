import { fetchTimezones, getTimezones } from '../timezones.service';
const axios = require('axios');
const sqlite = require('../sqlite.service');

const mockZones = [
  {
    countryCode: 'US',
    countryName: 'United States',
    zoneName: 'America/New_York',
    gmtOffset: -18000,
    timestamp: 1,
  },
];

jest.mock('axios', () => ({
  get: jest.fn(),
}));

jest.mock('../sqlite.service', () => ({
  initTimezoneTable: jest.fn(() => Promise.resolve()),
  getSavedTimezones: jest.fn(() => Promise.resolve([])),
  saveTimezones: jest.fn(() => Promise.resolve()),
}));

describe('timezones.service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (sqlite.getSavedTimezones as jest.Mock).mockResolvedValue([]);
  });

  describe('fetchTimezones', () => {
    it('returns zones when API status is OK', async () => {
      (axios.get as jest.Mock).mockResolvedValue({
        data: { status: 'OK', zones: mockZones },
      });
      const result = await fetchTimezones();
      expect(result).toEqual(mockZones);
    });

    it('throws when API status is not OK', async () => {
      (axios.get as jest.Mock).mockResolvedValue({
        data: { status: 'FAIL', message: 'Invalid key' },
      });
      await expect(fetchTimezones()).rejects.toThrow();
    });
  });

  describe('getTimezones', () => {
    it('returns saved timezones when available', async () => {
      (sqlite.getSavedTimezones as jest.Mock).mockResolvedValue(mockZones);
      const result = await getTimezones();
      expect(result).toEqual(mockZones);
      expect(axios.get).not.toHaveBeenCalled();
    });

    it('fetches and saves when no saved timezones', async () => {
      (axios.get as jest.Mock).mockResolvedValue({
        data: { status: 'OK', zones: mockZones },
      });
      const result = await getTimezones();
      expect(result).toEqual(mockZones);
      expect(sqlite.saveTimezones).toHaveBeenCalledWith(mockZones);
    });
  });
});

const mockExecuteSql = jest.fn();
const mockTransaction = jest.fn((cb: (tx: { executeSql: jest.Mock }) => void) =>
  cb({ executeSql: jest.fn() })
);

const mockDb = {
  executeSql: mockExecuteSql,
  transaction: mockTransaction,
};

jest.mock('react-native-sqlite-storage', () => ({
  openDatabase: jest.fn(() => Promise.resolve(mockDb)),
  enablePromise: jest.fn(),
}));

const TIMEZONE_US = {
  countryCode: 'US',
  countryName: 'United States',
  zoneName: 'America/New_York',
  gmtOffset: -18000,
  timestamp: 123,
};

const TIMEZONE_IL = {
  countryCode: 'IL',
  countryName: 'Israel',
  zoneName: 'Asia/Jerusalem',
  gmtOffset: 7200,
  timestamp: 1,
};

import {
  getDatabase,
  initTimezoneTable,
  saveTimezones,
  getSavedTimezones,
} from '../sqlite.service';

describe('sqlite.service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockExecuteSql.mockResolvedValue([{ rows: { length: 0, item: () => null } }]);
  });

  describe('getDatabase', () => {
    it('returns database instance', async () => {
      const SQLite = require('react-native-sqlite-storage');
      const db = await getDatabase();
      expect(SQLite.openDatabase).toHaveBeenCalled();
      expect(db).toBe(mockDb);
    });
  });

  describe('initTimezoneTable', () => {
    it('executes CREATE TABLE IF NOT EXISTS', async () => {
      await initTimezoneTable();
      expect(mockExecuteSql).toHaveBeenCalledWith(
        expect.stringContaining('CREATE TABLE IF NOT EXISTS timezones')
      );
    });
  });

  describe('saveTimezones', () => {
    it('does nothing when timezones array is empty', async () => {
      await saveTimezones([]);
      expect(mockTransaction).not.toHaveBeenCalled();
    });

    it('runs transaction for non-empty list', async () => {
      const timezones = [TIMEZONE_US];
      await saveTimezones(timezones);
      expect(mockTransaction).toHaveBeenCalled();
    });
  });

  describe('getSavedTimezones', () => {
    it('returns parsed rows from SELECT', async () => {
      const mockRows = {
        length: 1,
        item: (i: number) =>
          i === 0 ? TIMEZONE_IL : null,
      };
      mockExecuteSql.mockResolvedValue([{ rows: mockRows }]);
      const result = await getSavedTimezones();
      expect(result).toHaveLength(1);
      expect(result[0].zoneName).toBe(TIMEZONE_IL.zoneName);
    });
  });
});

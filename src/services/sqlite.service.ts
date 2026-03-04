import SQLite, { type SQLiteDatabase } from 'react-native-sqlite-storage';
import type { Timezone } from './interfaces';

SQLite.enablePromise(true);

const DATABASE_NAME = 'analog_clock.db';
const DATABASE_LOCATION = 'default';

let dbInstance: SQLiteDatabase | null = null;

export const getDatabase = async (): Promise<SQLiteDatabase> => {
  try {
    if (dbInstance) return dbInstance;

    console.log('[SQLite] Opening database', DATABASE_NAME);

    dbInstance = await SQLite.openDatabase({
      name: DATABASE_NAME,
      location: DATABASE_LOCATION,
    });

    console.log('[SQLite] Database opened successfully');

    return dbInstance;
  } catch (error) {
    console.error('[SQLite] Failed to open database', error);
    throw error;
  }
};

export const initTimezoneTable = async (): Promise<void> => {
  try {
    console.log('[SQLite] Initializing timezones table');

    const db = await getDatabase();

    await db.executeSql(
      `CREATE TABLE IF NOT EXISTS timezones (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      countryCode TEXT NOT NULL,
      countryName TEXT NOT NULL,
      zoneName TEXT NOT NULL UNIQUE,
      gmtOffset INTEGER NOT NULL,
      timestamp INTEGER NOT NULL
    );`,
    );

    console.log('[SQLite] Timezones table initialized successfully');
  } catch (error) {
    console.error('[SQLite] Failed to initialize timezones table', error);
    throw error;
  }
};

export const saveTimezones = async (timezones: Timezone[]): Promise<void> => {
  if (timezones.length === 0) return;

  try {
    console.log('[SQLite] Saving timezones', { count: timezones.length });

    const db = await getDatabase();

    await db.transaction(transaction => {
      transaction.executeSql('DELETE FROM timezones;');

      const insertSql =
        'INSERT OR REPLACE INTO timezones (countryCode, countryName, zoneName, gmtOffset, timestamp) VALUES (?, ?, ?, ?, ?);';

      for (const tz of timezones) {
        transaction.executeSql(insertSql, [
          tz.countryCode,
          tz.countryName,
          tz.zoneName,
          tz.gmtOffset,
          tz.timestamp,
        ]);
      }
    });

    console.log('[SQLite] Timezones saved successfully');
  } catch (error) {
    console.error('[SQLite] Failed to save timezones', error);
    throw error;
  }
};

export const getSavedTimezones = async (): Promise<Timezone[]> => {
  try {
    console.log('[SQLite] Loading saved timezones');

    const db = await getDatabase();

    const [result] = await db.executeSql('SELECT countryCode, countryName, zoneName, gmtOffset, timestamp FROM timezones;');

    const rows = result.rows;
    const items = Array.from({ length: rows.length }, (_, i) => rows.item(i) as Timezone);

    console.log('[SQLite] Loaded saved timezones', { count: items.length });

    return items;
  } catch (error) {
    console.error('[SQLite] Failed to load saved timezones', error);
    throw error;
  }
};
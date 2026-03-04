import axios from 'axios';
import type { Timezone, TimezoneApiResponse } from './interfaces';
import { getSavedTimezones, initTimezoneTable, saveTimezones } from './sqlite.service';
import strings from '../constants/strings';
import layout from '../constants/layout';

const TIMEZONEDB_API_KEY = 'DAFUO4G99JQS';
const TIMEZONEDB_BASE_URL = 'https://api.timezonedb.com/v2.1/list-time-zone';
const NON_SECURE_TIMEZONEDB_BASE_URL = 'http://api.timezonedb.com/v2.1/list-time-zone';

export const fetchTimezones = async (): Promise<Timezone[]> => {
  try {
    const baseUrl = layout.IS_ANDROID ? NON_SECURE_TIMEZONEDB_BASE_URL : TIMEZONEDB_BASE_URL;

    const url = `${baseUrl}?key=${TIMEZONEDB_API_KEY}&format=json`;

    const response = await axios.get<TimezoneApiResponse>(url);
    const data = response.data;

    if (data.status !== 'OK') {
      throw new Error(data?.message || 'Failed to fetch timezones');
    }

    return data.zones;
  } catch (error) {
    console.error(strings.ERROR_MESSAGE_TIMEZONE, error);
    throw error;
  }
};

export const getTimezones = async (): Promise<Timezone[]> => {
  try {
    await initTimezoneTable();

    const savedTimezones = await getSavedTimezones();

    if (savedTimezones.length > 0) {
      console.log('[TimezonesService] Returning saved timezones', { count: savedTimezones.length });
      return savedTimezones;
    }

    const fetchedTimezones = await fetchTimezones();

    await saveTimezones(fetchedTimezones);

    console.log('[TimezonesService] Returning fetched timezones', { count: fetchedTimezones.length });

    return fetchedTimezones;
  } catch (error) {
    console.error('[TimezonesService] Failed to get timezones', error);
    throw error;
  }
};


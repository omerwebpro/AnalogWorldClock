import { useEffect, useState } from 'react';
import { useClock } from './useClock';
import { useOrientation } from './useOrientation';
import { getHourAngle, getMinuteAngle, getSecondAngle } from '../utils/angles.utils';
import type { Timezone } from '../services/interfaces';
import { getTimezones } from '../services/timezones.service';
import strings from '../constants/strings';

const CLOCK_SIZE_RATIO = 0.85;
const MAX_CLOCK_SIZE = 360;

export const useAnalogClock = () => {
  const { width, height, isLandscape } = useOrientation();
  const shortestSide = Math.min(width, height);
  const size = Math.min(shortestSide * CLOCK_SIZE_RATIO, MAX_CLOCK_SIZE);

  const [isTimezoneModalVisible, setIsTimezoneModalVisible] = useState(false);
  const [selectedTimezone, setSelectedTimezone] = useState<Timezone | null>(null);
  const [timezones, setTimezones] = useState<Timezone[]>([]);
  const [isLoadingTimezones, setIsLoadingTimezones] = useState(true);
  const [timezonesError, setTimezonesError] = useState<string | null>(null);

  const time = useClock(selectedTimezone?.gmtOffset);
  const hourAngle = getHourAngle(time.hours, time.minutes);
  const minuteAngle = getMinuteAngle(time.minutes, time.seconds);
  const secondAngle = getSecondAngle(time.seconds);

  const handBase = size * 0.08;
  const hourLength = size * 0.25;
  const minuteLength = size * 0.35;
  const secondLength = size * 0.4;

  useEffect(() => {
    const loadTimezonesOnce = async () => {
      try {
        setIsLoadingTimezones(true);
        setTimezonesError(null);
        const zones = await getTimezones();
        setTimezones(zones);

        const deviceTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (deviceTimeZone) {
          const matching = zones.find((tz) => tz.zoneName === deviceTimeZone);
          if (matching) setSelectedTimezone(matching);
        }
      } catch (error) {
        console.error(strings.ERROR_MESSAGE_TIMEZONE, error);
        setTimezonesError(strings.ERROR_MESSAGE_TIMEZONES);
      } finally {
        setIsLoadingTimezones(false);
      }
    };

    loadTimezonesOnce();
  }, []);

  const openTimezoneModal = () => setIsTimezoneModalVisible(true);
  const closeTimezoneModal = () => setIsTimezoneModalVisible(false);

  return {
    size,
    isLandscape,
    hourAngle,
    minuteAngle,
    secondAngle,
    handBase,
    hourLength,
    minuteLength,
    secondLength,
    selectedTimezone,
    isTimezoneModalVisible,
    timezones,
    isLoadingTimezones,
    timezonesError,
    openTimezoneModal,
    closeTimezoneModal,
    setSelectedTimezone,
  };
};

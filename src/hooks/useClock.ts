import { useCallback, useEffect, useState } from 'react';
import type { ClockTime } from '../services/interfaces';

const MILLISECONDS_PER_MINUTE = 60000;
const MILLISECONDS_PER_SECOND = 1000;
const HOURS_ON_ANALOG_CLOCK = 12;

export const useClock = (gmtOffsetSeconds?: number | null): ClockTime => {
  const getTimeForOffset = useCallback(() => {
    const now = new Date();

    if (gmtOffsetSeconds == null) {
      return {
        hours: now.getHours() % HOURS_ON_ANALOG_CLOCK,
        minutes: now.getMinutes(),
        seconds: now.getSeconds(),
      };
    }

    const utcMs =
      now.getTime() + now.getTimezoneOffset() * MILLISECONDS_PER_MINUTE; // get the UTC time in milliseconds
    const timezoneMs = utcMs + gmtOffsetSeconds * MILLISECONDS_PER_SECOND; // convert the GMT offset to milliseconds
    const timezoneDate = new Date(timezoneMs);

    return {
      hours: timezoneDate.getHours() % HOURS_ON_ANALOG_CLOCK,
      minutes: timezoneDate.getMinutes(),
      seconds: timezoneDate.getSeconds(),
    };
  }, [gmtOffsetSeconds]);

  const [time, setTime] = useState<ClockTime>(() => getTimeForOffset());

  useEffect(() => {
    const updateTime = () => {
      setTime(getTimeForOffset());
    };

    updateTime();

    const id = setInterval(updateTime, MILLISECONDS_PER_SECOND);
    return () => clearInterval(id);
  }, [getTimeForOffset]);

  return time;
};

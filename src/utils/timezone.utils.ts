import strings from '../constants/strings';

const SECONDS_PER_HOUR = 3600;

export const formatGmtOffset = (gmtOffsetSeconds: number): string => {
  const hours = gmtOffsetSeconds / SECONDS_PER_HOUR;
  const sign = hours >= 0 ? strings.GMT_STRING_POSITIVE : strings.GMT_STRING_NEGATIVE;
  const formattedHours = hours.toFixed(1).replace(/\.0$/, strings.EMPTY_STRING);

  return `${sign} ${formattedHours}`;
};
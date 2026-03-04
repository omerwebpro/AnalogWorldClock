const DEGREES_PER_MINUTE = 6; // hand moves per minute (360 ÷ 60)
const DEGREES_PER_HOUR = 30; // hand moves per hour (360 ÷ 12)
const HOUR_DEGREES_PER_MINUTE = 0.5; //hand moves per minute (30 ÷ 60)
const MINUTE_DEGREES_PER_SECOND = 0.1; // hand moves per second (6 ÷ 60)

export const getHourAngle = (hours: number, minutes: number): number => DEGREES_PER_HOUR * hours + HOUR_DEGREES_PER_MINUTE * minutes;

export const getMinuteAngle = (minutes: number, seconds: number): number =>  DEGREES_PER_MINUTE * minutes + MINUTE_DEGREES_PER_SECOND * seconds;

export const getSecondAngle = (seconds: number): number => DEGREES_PER_MINUTE * seconds;

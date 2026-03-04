import type { TickMetrics } from './interfaces';

const DEGREES_PER_TICK = 6; // 360° / 60 ticks
const ANGLE_OFFSET_DEGREES = 90;
const MAJOR_TICK_INTERVAL = 5;
const MAJOR_TICK_LENGTH_RATIO = 0.03;
const MINOR_TICK_LENGTH_RATIO = 0.02;
const MAJOR_TICK_WIDTH = 3;
const MINOR_TICK_WIDTH = 1.5;
const DEGREES_TO_RADIANS = Math.PI / 180;

export const getTickMetrics = (
  index: number,
  size: number,
  radius: number,
  borderWidth: number,
): TickMetrics => {
  const angleInRadians = ((index * DEGREES_PER_TICK) - ANGLE_OFFSET_DEGREES) * DEGREES_TO_RADIANS;
  const isMajor = index % MAJOR_TICK_INTERVAL === 0;
  const tickLength = isMajor ? size * MAJOR_TICK_LENGTH_RATIO : size * MINOR_TICK_LENGTH_RATIO;
  const tickWidth = isMajor ? MAJOR_TICK_WIDTH : MINOR_TICK_WIDTH;
  const borderInnerRadius = radius - borderWidth / 2;
  const tickRadius = borderInnerRadius - tickLength / 2; // tick tip sits exactly at inner edge of border
  const x = radius + tickRadius * Math.cos(angleInRadians);
  const y = radius + tickRadius * Math.sin(angleInRadians);

  return { angle: angleInRadians, tickLength, tickWidth, x, y };
};
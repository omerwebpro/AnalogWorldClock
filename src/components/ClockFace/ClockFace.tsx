import { StyleSheet, View } from 'react-native';
import type { ClockFaceProps } from '../interfaces';
import colors from '../../constants/colors';
import layout from '../../constants/layout';
import { getTickMetrics } from '../../utils/clockFace.utils';

export const ClockFace = ({ size, children }: ClockFaceProps) => {
  const radius = size / 2;

  return (
    <View style={[styles.face, { width: size, height: size, borderRadius: radius }]}>
      {Array.from({ length: layout.CLOCK_TICK_COUNT }, (_, i) => {
        const { angle, tickLength, tickWidth, x, y } = getTickMetrics(
          i,
          size,
          radius,
          layout.CLOCK_FACE_BORDER_WIDTH,
        );

        return (
          <View
            key={i}
            style={[
              styles.tick,
              {
                left: x,
                top: y,
                width: tickWidth,
                height: tickLength,
                transform: [
                  { translateX: -tickWidth / 2 },
                  { translateY: -tickLength / 2 },
                  { rotate: `${angle + layout.CLOCK_TICK_ANGLE_OFFSET_RAD}rad` },
                ],
              },
            ]}
          />
        );
      })}
      {children}
      <View
        style={[
          styles.centerCap,
          {
            marginLeft: -(size * layout.CLOCK_CENTER_CAP_MARGIN_LEFT_RATIO),
            marginTop: -(size * layout.CLOCK_CENTER_CAP_MARGIN_TOP_RATIO),
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  face: {
    backgroundColor: colors.clockBackground,
    borderColor: colors.clockBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tick: {
    position: 'absolute',
    backgroundColor: colors.clockTick,
  },
  number: {
    position: 'absolute',
    color: colors.clockTick,
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 12,
  },
  centerCap: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    backgroundColor: colors.clockBorder,
    width: layout.CLOCK_CENTER_CAP_SIZE,
    height: layout.CLOCK_CENTER_CAP_SIZE,
    borderRadius: layout.CLOCK_CENTER_CAP_SIZE,
  },
});

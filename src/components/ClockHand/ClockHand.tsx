import { StyleSheet, View } from 'react-native';
import type { ClockHandProps } from '../interfaces';
import layout from '../../constants/layout';

export const ClockHand = ({ angle, length, width, color }: ClockHandProps) => {
  return (
    <View
      style={[
        styles.pivot,
        { transform: [{ rotate: `${angle}deg` }] },
      ]}
    >
      <View
        style={[
          styles.hand,
          {
            width,
            height: length,
            backgroundColor: color,
            marginLeft: -width / 2,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  pivot: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: 0,
    height: 0,
  },
  hand: {
    position: 'absolute',
    bottom: 0,
    borderRadius: layout.CLOCK_HAND_BORDER_RADIUS,
  },
});

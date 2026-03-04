import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ClockFace } from '../ClockFace/ClockFace';
import { ClockHand } from '../ClockHand/ClockHand';
import { TimezoneModal } from '../TimezoneModal/TimezoneModal';
import { useAnalogClock } from '../../hooks/useAnalogClock';
import strings from '../../constants/strings';
import colors from '../../constants/colors';
import layout from '../../constants/layout';

export const AnalogClock = () => {
  const {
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
  } = useAnalogClock();

  const hourHandWidth = useMemo(
    () => handBase * layout.HAND_WIDTH_RATIO_HOUR_MINUTE,
    [handBase],
  );

  const minuteHandWidth = useMemo(
    () => handBase * layout.HAND_WIDTH_RATIO_HOUR_MINUTE,
    [handBase],
  );

  const secondHandWidth = useMemo(
    () => handBase * layout.HAND_WIDTH_RATIO_SECOND,
    [handBase],
  );

  return (
    <View style={[styles.container, isLandscape && styles.containerLandscape]}>
      <TouchableOpacity
        style={[styles.timezoneButton, isLandscape && styles.timezoneButtonLandscape]}
        onPress={openTimezoneModal}
      >
        <Text style={styles.timezoneButtonText} numberOfLines={1}>
          {selectedTimezone ? selectedTimezone.zoneName : strings.SELECT_TIMEZONE_BUTTON_TITLE}
        </Text>
      </TouchableOpacity>
      <ClockFace size={size}>
        <ClockHand
          angle={hourAngle}
          length={hourLength}
          width={hourHandWidth}
          color={colors.textPrimary}
        />
        <ClockHand
          angle={minuteAngle}
          length={minuteLength}
          width={minuteHandWidth}
          color={colors.textOnLight}
        />
        <ClockHand
          angle={secondAngle}
          length={secondLength}
          width={secondHandWidth}
          color={colors.clockCenter}
        />
      </ClockFace>
      <TimezoneModal
        visible={isTimezoneModalVisible}
        onClose={closeTimezoneModal}
        onSelect={setSelectedTimezone}
        timezones={timezones}
        isLoadingTimezones={isLoadingTimezones}
        timezonesError={timezonesError}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  containerLandscape: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  timezoneButton: {
    position: 'absolute',
    top: layout.TIMEZONE_BUTTON_TOP_PORTRAIT,
    paddingHorizontal: layout.TIMEZONE_BUTTON_PADDING_H,
    paddingVertical: layout.TIMEZONE_BUTTON_PADDING_V,
    borderRadius: layout.TIMEZONE_BUTTON_BORDER_RADIUS,
    backgroundColor: colors.timezoneButtonBackground,
    zIndex: 2,
    maxWidth: '80%',
  },
  timezoneButtonLandscape: {
    top: layout.TIMEZONE_BUTTON_TOP_LANDSCAPE,
    left: layout.TIMEZONE_BUTTON_LEFT_LANDSCAPE,
    alignSelf: 'flex-start',
  },
  timezoneButtonText: {
    fontSize: layout.FONT_SIZE_BODY,
    color: colors.textOnLight,
  },
});

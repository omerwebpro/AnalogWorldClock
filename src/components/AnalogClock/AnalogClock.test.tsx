import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { AnalogClock } from './AnalogClock';

const mockOpen = jest.fn();
const mockClose = jest.fn();
const mockSetTimezone = jest.fn();

jest.mock('../../hooks/useAnalogClock', () => ({
  useAnalogClock: () => ({
    size: 200,
    isLandscape: false,
    hourAngle: 0,
    minuteAngle: 0,
    secondAngle: 0,
    handBase: 16,
    hourLength: 50,
    minuteLength: 70,
    secondLength: 80,
    selectedTimezone: null,
    isTimezoneModalVisible: false,
    timezones: [],
    isLoadingTimezones: false,
    timezonesError: null,
    openTimezoneModal: mockOpen,
    closeTimezoneModal: mockClose,
    setSelectedTimezone: mockSetTimezone,
  }),
}));

describe('AnalogClock', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders timezone button with default text when no timezone selected', () => {
    render(<AnalogClock />);
    expect(screen.getByText('Select Timezone')).toBeTruthy();
  });

  it('opens timezone modal when timezone button is pressed', () => {
    render(<AnalogClock />);
    fireEvent.press(screen.getByText('Select Timezone'));
    expect(mockOpen).toHaveBeenCalled();
  });
});

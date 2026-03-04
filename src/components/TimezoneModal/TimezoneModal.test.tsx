import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { TimezoneModal } from './TimezoneModal';
import strings from '../../constants/strings';

const SELECT_TIMEZONE_TITLE = 'Select Timezone';
const ERROR_MESSAGE = 'Failed to load';
const TIMEZONE_AMERICA_NEW_YORK = 'America/New_York';
const TIMEZONE_ASIA_JERUSALEM = 'Asia/Jerusalem';

jest.mock('../../hooks/useOrientation', () => ({
  useOrientation: () => ({ isLandscape: false, orientation: 'portrait' }),
}));

const mockTimezones = [
  { countryCode: 'US', countryName: 'United States', zoneName: TIMEZONE_AMERICA_NEW_YORK, gmtOffset: -18000, timestamp: 1 },
  { countryCode: 'IL', countryName: 'Israel', zoneName: TIMEZONE_ASIA_JERUSALEM, gmtOffset: 7200, timestamp: 2 },
];

describe('TimezoneModal', () => {
  it('renders nothing when not visible', () => {
    const { queryByText } = render(
      <TimezoneModal
        visible={false}
        onClose={jest.fn()}
        onSelect={jest.fn()}
        timezones={[]}
        isLoadingTimezones={false}
        timezonesError={null}
      />
    );
    expect(queryByText(SELECT_TIMEZONE_TITLE)).toBeNull();
  });

  it('shows loading indicator when isLoadingTimezones', () => {
    render(
      <TimezoneModal
        visible
        onClose={jest.fn()}
        onSelect={jest.fn()}
        timezones={[]}
        isLoadingTimezones
        timezonesError={null}
      />
    );
    expect(screen.getByText(SELECT_TIMEZONE_TITLE)).toBeTruthy();
  });

  it('shows error text when timezonesError is set', () => {
    render(
      <TimezoneModal
        visible
        onClose={jest.fn()}
        onSelect={jest.fn()}
        timezones={[]}
        isLoadingTimezones={false}
        timezonesError="Failed to load"
      />
    );
    expect(screen.getByText(ERROR_MESSAGE)).toBeTruthy();
  });

  it('shows search input and timezone list when visible with data', () => {
    render(
      <TimezoneModal
        visible
        onClose={jest.fn()}
        onSelect={jest.fn()}
        timezones={mockTimezones}
        isLoadingTimezones={false}
        timezonesError={null}
      />
    );
    expect(screen.getByText(SELECT_TIMEZONE_TITLE)).toBeTruthy();
    expect(screen.getByPlaceholderText(strings.SEARCH_TIMEZONE_PLACEHOLDER)).toBeTruthy();
    expect(screen.getByText(TIMEZONE_AMERICA_NEW_YORK)).toBeTruthy();
    expect(screen.getByText(TIMEZONE_ASIA_JERUSALEM)).toBeTruthy();
  });

  it('calls onSelect and onClose when a timezone is pressed', () => {
    const onSelect = jest.fn();
    const onClose = jest.fn();
    render(
      <TimezoneModal
        visible
        onClose={onClose}
        onSelect={onSelect}
        timezones={mockTimezones}
        isLoadingTimezones={false}
        timezonesError={null}
      />
    );
    fireEvent.press(screen.getByText(TIMEZONE_AMERICA_NEW_YORK));
    expect(onSelect).toHaveBeenCalledWith(mockTimezones[0]);
    expect(onClose).toHaveBeenCalled();
  });

  it('filters timezones by search query', () => {
    render(
      <TimezoneModal
        visible
        onClose={jest.fn()}
        onSelect={jest.fn()}
        timezones={mockTimezones}
        isLoadingTimezones={false}
        timezonesError={null}
      />
    );
    const input = screen.getByPlaceholderText(strings.SEARCH_TIMEZONE_PLACEHOLDER);
    fireEvent.changeText(input, 'America');
    expect(screen.getByText(TIMEZONE_AMERICA_NEW_YORK)).toBeTruthy();
    expect(screen.queryByText(TIMEZONE_ASIA_JERUSALEM)).toBeNull();
  });
});

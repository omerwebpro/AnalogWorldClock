export interface Timezone {
  countryCode: string;
  countryName: string;
  zoneName: string;
  gmtOffset: number;
  timestamp: number;
}

export interface TimezoneApiResponse {
  status: string;
  message: string | null;
  zones: Timezone[];
}

export interface ClockTime {
  hours: number;
  minutes: number;
  seconds: number;
}

export interface TimezoneModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (timezone: Timezone) => void;
  timezones: Timezone[];
  isLoadingTimezones: boolean;
  timezonesError: string | null;
}

export interface UseTimezoneModalParams {
  visible: boolean;
  onClose: () => void;
  onSelect: (timezone: Timezone) => void;
  timezones: Timezone[];
}
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Timezone, UseTimezoneModalParams } from '../services/interfaces';
import strings from '../constants/strings';

export const useTimezoneModal = ({
  visible,
  onClose,
  onSelect,
  timezones,
}: UseTimezoneModalParams) => {
  const [searchQuery, setSearchQuery] = useState<string>(strings.EMPTY_STRING);

  useEffect(() => {
    if (!visible) {
      setSearchQuery(strings.EMPTY_STRING);
    }
  }, [visible]);

  const filteredTimezones = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return timezones;
    }

    return timezones.filter(
      tz =>
        tz.zoneName.toLowerCase().includes(query) ||
        tz.countryName.toLowerCase().includes(query),
    );
  }, [timezones, searchQuery]);

  const handleSelectTimezone = useCallback(
    (timezone: Timezone) => {
      onSelect(timezone);
      onClose();
    },
    [onSelect, onClose],
  );

  return {
    searchQuery,
    setSearchQuery,
    filteredTimezones,
    handleSelectTimezone,
  };
};


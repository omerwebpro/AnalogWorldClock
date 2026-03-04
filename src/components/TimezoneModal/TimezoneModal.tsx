import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import type { Timezone, TimezoneModalProps } from '../../services/interfaces';
import { formatGmtOffset } from '../../utils/timezone.utils';
import { useOrientation } from '../../hooks/useOrientation';
import { useTimezoneModal } from '../../hooks/useTimezoneModal';
import strings from '../../constants/strings';
import colors from '../../constants/colors';
import layout from '../../constants/layout';

export const TimezoneModal = ({
  visible,
  onClose,
  onSelect,
  timezones,
  isLoadingTimezones,
  timezonesError,
}: TimezoneModalProps) => {
  const { isLandscape, orientation } = useOrientation();
  const {
    searchQuery,
    setSearchQuery,
    filteredTimezones,
    handleSelectTimezone,
  } = useTimezoneModal({
    visible,
    onClose,
    onSelect,
    timezones,
  });

  
  const renderTimezoneItem = useCallback((item: Timezone) => (
    <Pressable style={styles.timezoneItem} onPress={() => handleSelectTimezone(item)}>
      <Text style={styles.timezoneName}>{item.zoneName}</Text>
      <Text style={styles.timezoneOffset}>{formatGmtOffset(item.gmtOffset)}</Text>
    </Pressable>
  ), [handleSelectTimezone]);

  const renderItem = useCallback(
    ({ item }: { item: Timezone }) => renderTimezoneItem(item),
    [renderTimezoneItem],
  );

  const keyExtractor = useCallback((item: Timezone) => item.zoneName, []);

  const renderContent = useCallback(() => {
    if (isLoadingTimezones) return <ActivityIndicator size="small" />;
    if (timezonesError) return <Text style={styles.errorText}>{timezonesError}</Text>;
    return (
      <View style={styles.timezoneListContainer}>
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder={strings.SEARCH_TIMEZONE_PLACEHOLDER}
          placeholderTextColor={colors.textSecondary}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <FlashList
          style={styles.timezoneListContainer}
          data={filteredTimezones}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
    );
  }, [isLoadingTimezones, timezonesError, searchQuery, setSearchQuery, filteredTimezones, keyExtractor, renderItem]);

  return (
    <Modal
      key={orientation}
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
      supportedOrientations={[...layout.SUPPORTED_ORIENTATIONS]}
    >
      <Pressable
        style={[styles.backdrop, isLandscape && styles.backdropLandscape]}
        onPress={onClose}
      >
        <Pressable
          style={[styles.modalContent, isLandscape && styles.modalContentLandscape]}
          onPress={event => event.stopPropagation()}
        >
          <Text style={styles.modalTitle}>{strings.SELECT_TIMEZONE_BUTTON_TITLE}</Text>
          {renderContent()}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.backdrop,
    justifyContent: 'flex-end',
  },
  backdropLandscape: {
    alignItems: 'center',
  },
  modalContent: {
    maxHeight: '80%',
    backgroundColor: colors.surface,
    borderTopLeftRadius: layout.MODAL_BORDER_RADIUS,
    borderTopRightRadius: layout.MODAL_BORDER_RADIUS,
    paddingHorizontal: layout.MODAL_PADDING_H,
    paddingTop: layout.MODAL_PADDING_TOP,
    paddingBottom: layout.MODAL_PADDING_BOTTOM,
  },
  modalContentLandscape: {
    width: '70%',
    maxHeight: '70%',
    borderRadius: layout.MODAL_BORDER_RADIUS,
  },
  modalTitle: {
    fontSize: layout.FONT_SIZE_TITLE,
    fontWeight: '600',
    marginBottom: layout.MODAL_TITLE_MARGIN_BOTTOM,
    color: colors.textPrimary,
  },
  searchInput: {
    backgroundColor: colors.timezoneButtonBackground,
    borderRadius: layout.SEARCH_INPUT_BORDER_RADIUS,
    paddingHorizontal: layout.SEARCH_INPUT_PADDING_H,
    paddingVertical: layout.SEARCH_INPUT_PADDING_V,
    fontSize: layout.FONT_SIZE_BODY,
    color: colors.textPrimary,
    marginBottom: layout.SEARCH_INPUT_MARGIN_BOTTOM,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  loadingContainer: {
    paddingVertical: 20,
  },
  timezoneItem: {
    paddingVertical: layout.SEARCH_INPUT_PADDING_V,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  timezoneName: {
    fontSize: layout.FONT_SIZE_BODY,
    color: colors.textPrimary,
  },
  timezoneListContainer: {
    height: '100%',
    paddingBottom: layout.MODAL_PADDING_H
  },
  timezoneOffset: {
    fontSize: layout.FONT_SIZE_CAPTION,
    color: colors.textSecondary,
    marginTop: 2,
  },
  errorText: {
    marginBottom: layout.MODAL_TITLE_MARGIN_BOTTOM,
    fontSize: layout.FONT_SIZE_CAPTION,
    color: colors.error,
  },
});

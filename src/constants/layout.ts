import { Platform } from "react-native";

const layout = {
  SUPPORTED_ORIENTATIONS: [
    'portrait',
    'portrait-upside-down',
    'landscape',
    'landscape-left',
    'landscape-right',
  ] as const,
  /** Default padding*/
  SCREEN_PADDING: 16,
  /** Timezone portrait) */
  TIMEZONE_BUTTON_TOP_PORTRAIT: 80,
  /** Timezone in landscape */
  TIMEZONE_BUTTON_TOP_LANDSCAPE: 24,
  TIMEZONE_BUTTON_LEFT_LANDSCAPE: 24,
  TIMEZONE_BUTTON_PADDING_H: 16,
  TIMEZONE_BUTTON_PADDING_V: 10,
  TIMEZONE_BUTTON_BORDER_RADIUS: 20,
  /** Clock face */
  CLOCK_FACE_BORDER_WIDTH: 3,
  CLOCK_TICK_COUNT: 60,
  /** Radians */
  CLOCK_TICK_ANGLE_OFFSET_RAD: Math.PI / 2,
  /** Center cap */
  CLOCK_CENTER_CAP_MARGIN_LEFT_RATIO: 0.035,
  CLOCK_CENTER_CAP_MARGIN_TOP_RATIO: 0.025,
  CLOCK_CENTER_CAP_SIZE: 20,
  /** Hand width */
  HAND_WIDTH_RATIO_HOUR_MINUTE: 0.25,
  HAND_WIDTH_RATIO_SECOND: 0.1,
  /** Modal */
  MODAL_BORDER_RADIUS: 16,
  MODAL_PADDING_H: 16,
  MODAL_PADDING_TOP: 16,
  MODAL_PADDING_BOTTOM: 24,
  MODAL_TITLE_MARGIN_BOTTOM: 12,
  SEARCH_INPUT_BORDER_RADIUS: 8,
  SEARCH_INPUT_PADDING_H: 12,
  SEARCH_INPUT_PADDING_V: 10,
  SEARCH_INPUT_MARGIN_BOTTOM: 12,
  FONT_SIZE_TITLE: 16,
  FONT_SIZE_BODY: 14,
  FONT_SIZE_CAPTION: 12,
  CLOCK_HAND_BORDER_RADIUS: 10,
  /** Platform */
  IS_ANDROID: Platform.OS === 'android',
} as const;

export default layout;


import { useWindowDimensions } from 'react-native';

type Orientation = 'portrait' | 'landscape';

export const useOrientation = () => {
  const { width, height } = useWindowDimensions();

  const isLandscape = width > height;

  const orientation: Orientation = isLandscape ? 'landscape' : 'portrait';

  return {
    orientation,
    isLandscape,
    isPortrait: !isLandscape,
    width,
    height,
  };
};


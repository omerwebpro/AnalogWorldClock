import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import colors from './src/constants/colors';
import layout from './src/constants/layout';
import { AnalogClock } from './src/components/AnalogClock/AnalogClock';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <AnalogClock />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: layout.SCREEN_PADDING,
    backgroundColor: colors.background,
  },
});

export default App;

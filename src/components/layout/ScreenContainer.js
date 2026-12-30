import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Pembungkus layar: warna latar, jarak aman atas, dan status bar.
export default function ScreenContainer({ backgroundColor, children }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { backgroundColor, paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});

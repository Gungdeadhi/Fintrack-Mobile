import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { colorLogin } from '../../../constants/colors';

// Logo dan nama aplikasi di bagian atas halaman auth.
export default function AuthHeader() {
  return (
    <View style={styles.header}>
      <View style={styles.logo}>
        <MaterialCommunityIcons name="wallet" size={16} color={colorLogin.white} />
      </View>
      <Text style={styles.brand}>FinTrack</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  logo: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colorLogin.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 15,
    lineHeight: 20,
    color: colorLogin.text,
  },
});

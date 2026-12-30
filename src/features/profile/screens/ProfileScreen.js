import { StyleSheet, Text, View } from 'react-native';

import colors from '../../../constants/colors';

// Layar sementara, menunggu desain halaman Profil.
export default function ProfileScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Profil segera hadir</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  text: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});

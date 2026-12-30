import { StyleSheet, Text, View } from 'react-native';

import colors from '../../../constants/colors';

// Layar sementara, menunggu desain halaman Anggaran.
export default function BudgetScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Anggaran segera hadir</Text>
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

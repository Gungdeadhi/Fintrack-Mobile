import { Pressable, StyleSheet, Text, View } from 'react-native';

import TransactionList from '../../transaction/components/TransactionList';
import { colorDashboard } from '../../../constants/colors';

export default function RecentTransactions({ transactions, onPressSeeAll }) {
  return (
    <>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Pengeluaran dari Email</Text>
        <Pressable
          accessibilityRole="button"
          hitSlop={8}
          onPress={onPressSeeAll}
        >
          <Text style={styles.seeAll}>Lihat Semua</Text>
        </Pressable>
      </View>

      <TransactionList items={transactions} />
    </>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 8,
  },
  sectionTitle: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 15,
    lineHeight: 20,
    color: colorDashboard.text,
  },
  seeAll: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: colorDashboard.primary,
  },
});

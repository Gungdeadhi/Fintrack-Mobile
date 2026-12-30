import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { colorComponent } from '../../../constants/colors';
import formatCurrency from '../../../utils/formatCurrency';

// Satu baris transaksi. item: { id, icon, title, info, amount }
export default function TransactionCard({ item, showDivider }) {
  return (
    <View style={[styles.row, showDivider && styles.rowDivider]}>
      <View style={styles.rowIcon}>
        <MaterialCommunityIcons name={item.icon} size={18} color={colorComponent.primary} />
      </View>
      <View style={styles.rowTexts}>
        <Text style={styles.rowTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.rowInfo} numberOfLines={1}>{item.info}</Text>
      </View>
      <Text style={styles.rowAmount}>{formatCurrency(-item.amount)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colorComponent.border,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colorComponent.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTexts: {
    flex: 1,
  },
  rowTitle: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: colorComponent.text,
  },
  rowInfo: {
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorComponent.textSecondary,
  },
  rowAmount: {
    fontFamily: 'RobotoMono_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: colorComponent.text,
  },
});

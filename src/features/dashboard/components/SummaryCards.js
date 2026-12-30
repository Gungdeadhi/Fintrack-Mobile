import { StyleSheet, Text, View } from 'react-native';

import { colorDashboard } from '../../../constants/colors';
import formatCurrency from '../../../utils/formatCurrency';

// Dua kartu ringkasan: anggaran bulanan dan sumber m-banking.
export default function SummaryCards({ spent, budget, banks }) {
  const usedPercent = budget > 0 ? Math.round((spent / budget) * 100) : 0;

  return (
    <View style={styles.cards}>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Anggaran Bulanan</Text>
          <Text style={styles.cardValue}>{usedPercent}%</Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.trackFill, { width: `${Math.min(usedPercent, 100)}%` }]} />
        </View>
        <Text style={styles.cardNote}>Batas {formatCurrency(budget)}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Sumber M-Banking</Text>
          <Text style={styles.cardValue}>{banks.length} bank</Text>
        </View>
        <View style={styles.chips}>
          {banks.map((bank) => (
            <View key={bank} style={styles.chip}>
              <Text style={styles.chipText}>{bank}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.cardNote}>Otomatis dari inbox</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cards: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 11,
  },
  card: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 8,
    minHeight: 108,
    padding: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colorDashboard.border,
    backgroundColor: colorDashboard.white,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardTitle: {
    flexShrink: 1,
    fontFamily: 'Nunito_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: colorDashboard.text,
  },
  cardValue: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: colorDashboard.primary,
  },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colorDashboard.track,
    overflow: 'hidden',
  },
  trackFill: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colorDashboard.primary,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  chip: {
    paddingHorizontal: 8,
    paddingVertical: 1,
    borderRadius: 10,
    backgroundColor: colorDashboard.chip,
  },
  chipText: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: colorDashboard.chipText,
  },
  cardNote: {
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorDashboard.textSecondary,
  },
});

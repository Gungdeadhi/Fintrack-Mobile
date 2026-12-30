import { StyleSheet, Text, View } from 'react-native';

import { colorBudget } from '../../../constants/colors';
import formatCurrency from '../../../utils/formatCurrency';

// Kartu hijau berisi total batas, pemakaian, dan sisa anggaran.
export default function BudgetSummaryCard({ spent, limit }) {
  const percent = limit > 0 ? Math.round((spent / limit) * 100) : 0;

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.label} numberOfLines={1}>Rencana Batas Pengeluaran</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{percent}% terpakai</Text>
        </View>
      </View>
      <Text style={styles.total} numberOfLines={1} adjustsFontSizeToFit>
        {formatCurrency(limit)}
      </Text>

      <View style={styles.track}>
        <View style={[styles.trackFill, { width: `${Math.min(percent, 100)}%` }]} />
      </View>

      <View style={styles.stats}>
        <View>
          <Text style={styles.statLabel}>Terpakai (Email)</Text>
          <Text style={styles.statValue}>{formatCurrency(spent)}</Text>
        </View>
        <View style={styles.statRight}>
          <Text style={styles.statLabel}>Sisa Anggaran</Text>
          <Text style={styles.statValue}>{formatCurrency(limit - spent)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 20,
    backgroundColor: colorBudget.primary,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  label: {
    flex: 1,
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
    color: colorBudget.mint,
  },
  total: {
    marginTop: -6,
    fontFamily: 'Lexend_700Bold',
    fontSize: 30,
    lineHeight: 38,
    letterSpacing: -0.6,
    color: colorBudget.white,
  },
  badge: {
    height: 24,
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: colorBudget.heroOverlay,
  },
  badgeText: {
    fontFamily: 'RobotoMono_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: colorBudget.mint,
  },
  track: {
    height: 8,
    marginTop: 10,
    borderRadius: 4,
    backgroundColor: colorBudget.heroOverlay,
    overflow: 'hidden',
  },
  trackFill: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colorBudget.mint,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 7,
    borderTopWidth: 1,
    borderTopColor: colorBudget.heroOverlay,
  },
  statRight: {
    alignItems: 'flex-end',
  },
  statLabel: {
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorBudget.mint,
  },
  statValue: {
    fontFamily: 'RobotoMono_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: colorBudget.white,
  },
});

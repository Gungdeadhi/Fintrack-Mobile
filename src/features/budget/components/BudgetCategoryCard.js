import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { colorBudget } from '../../../constants/colors';
import formatCurrency from '../../../utils/formatCurrency';

const WARNING_PERCENT = 80; // mulai persentase ini kartu berwarna oranye

// Pemakaian satu kategori. category: { id, name, icon, spent, limit }
export default function BudgetCategoryCard({ category, onPressEdit }) {
  const { name, icon, spent, limit } = category;
  const percent = limit > 0 ? Math.round((spent / limit) * 100) : 0;
  const warning = percent >= WARNING_PERCENT;
  const accent = warning ? colorBudget.warning : colorBudget.primary;

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={[styles.icon, warning && styles.iconWarning]}>
          <MaterialCommunityIcons name={icon} size={18} color={accent} />
        </View>
        <View style={styles.texts}>
          <Text style={styles.name} numberOfLines={1}>{name}</Text>
          <Text style={styles.amount} numberOfLines={1} adjustsFontSizeToFit>
            {formatCurrency(spent)} / {formatCurrency(limit)}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Ubah ${name}`}
          hitSlop={10}
          onPress={onPressEdit}
          style={styles.edit}
        >
          <Text style={styles.editText}>Ubah</Text>
        </Pressable>
      </View>

      <View style={styles.progress}>
        <View style={styles.track}>
          <View
            style={[
              styles.trackFill,
              { width: `${Math.min(percent, 100)}%`, backgroundColor: accent },
            ]}
          />
        </View>
        <Text style={[styles.percent, { color: accent }]}>{percent}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colorBudget.border,
    backgroundColor: colorBudget.white,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colorBudget.soft,
  },
  iconWarning: {
    backgroundColor: colorBudget.warningSoft,
  },
  texts: {
    flex: 1,
  },
  name: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: colorBudget.text,
  },
  amount: {
    fontFamily: 'RobotoMono_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorBudget.textSecondary,
  },
  edit: {
    height: 22,
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderRadius: 11,
    backgroundColor: colorBudget.soft,
  },
  editText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: colorBudget.primary,
  },
  progress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  track: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: colorBudget.track,
    overflow: 'hidden',
  },
  trackFill: {
    height: 8,
    borderRadius: 4,
  },
  percent: {
    fontFamily: 'RobotoMono_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
  },
});

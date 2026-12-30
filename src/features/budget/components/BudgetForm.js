import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { colorBudget } from '../../../constants/colors';
import formatCurrency from '../../../utils/formatCurrency';

const PRESETS = [
  { label: '500 rb', value: 500000 },
  { label: '1 jt', value: 1000000 },
  { label: '1,5 jt', value: 1500000 },
  { label: '2 jt', value: 2000000 },
];

// Form untuk mengatur batas satu kategori.
export default function BudgetForm({
  categories,
  category,
  onChangeCategory,
  limit,
  onChangeLimit,
  reminder,
  onChangeReminder,
  saved,
  onSave,
}) {
  const [open, setOpen] = useState(false);
  const canSave = limit > 0;

  const selectCategory = (id) => {
    setOpen(false);
    onChangeCategory(id);
  };

  // Simpan hanya angkanya, lalu tampilkan lagi dengan titik ribuan.
  const handleChangeText = (text) => onChangeLimit(Number(text.replace(/\D/g, '').slice(0, 12)));

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Atur Batasan Anggaran</Text>
      <Text style={styles.description}>Buat atau ubah batas pengeluaran bulanan per kategori.</Text>

      <Text style={styles.label}>Kategori Pengeluaran</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Kategori: ${category.name}`}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen((value) => !value)}
        style={styles.field}
      >
        <Text style={styles.fieldText} numberOfLines={1}>{category.name}</Text>
        <MaterialCommunityIcons
          name={open ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={colorBudget.textSecondary}
        />
      </Pressable>
      {open && (
        <View style={styles.options}>
          {categories.map((item) => (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              onPress={() => selectCategory(item.id)}
              style={[styles.option, item.id === category.id && styles.optionActive]}
            >
              <Text style={styles.fieldText}>{item.name}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <Text style={styles.label}>Batas Maksimal per Bulan</Text>
      <View style={styles.field}>
        <Text style={styles.prefix}>Rp</Text>
        <TextInput
          accessibilityLabel="Batas maksimal per bulan"
          value={limit > 0 ? formatCurrency(limit).replace('Rp ', '') : ''}
          onChangeText={handleChangeText}
          placeholder="0"
          placeholderTextColor={colorBudget.textSecondary}
          keyboardType="number-pad"
          style={styles.input}
        />
      </View>

      <View style={styles.presets}>
        {PRESETS.map((preset) => (
          <Pressable
            key={preset.value}
            accessibilityRole="button"
            hitSlop={{ top: 6, bottom: 6 }}
            onPress={() => onChangeLimit(preset.value)}
            style={styles.preset}
          >
            <Text style={styles.presetText}>{preset.label}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        accessibilityRole="checkbox"
        aria-checked={reminder}
        onPress={() => onChangeReminder(!reminder)}
        style={styles.reminder}
      >
        <MaterialCommunityIcons name="bell-ring-outline" size={18} color={colorBudget.primary} />
        <Text style={styles.reminderText}>Ingatkan saat pemakaian mencapai 80%</Text>
        <MaterialCommunityIcons
          name={reminder ? 'check-circle' : 'checkbox-blank-circle-outline'}
          size={20}
          color={colorBudget.primary}
        />
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !canSave }}
        disabled={!canSave}
        onPress={onSave}
        style={({ pressed }) => [styles.save, (pressed || !canSave) && styles.saveDimmed]}
      >
        <Text style={styles.saveText}>{saved ? 'Anggaran Tersimpan' : 'Simpan Rencana Anggaran'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 12,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colorBudget.border,
    backgroundColor: colorBudget.white,
  },
  title: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 15,
    lineHeight: 20,
    color: colorBudget.text,
  },
  description: {
    marginTop: 2,
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorBudget.textSecondary,
  },
  label: {
    marginTop: 12,
    marginBottom: 4,
    fontFamily: 'Nunito_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: colorBudget.text,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 38,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colorBudget.border,
    backgroundColor: colorBudget.white,
  },
  fieldText: {
    flex: 1,
    fontFamily: 'Nunito_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: colorBudget.text,
  },
  options: {
    marginTop: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colorBudget.border,
    overflow: 'hidden',
  },
  option: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  optionActive: {
    backgroundColor: colorBudget.soft,
  },
  prefix: {
    fontFamily: 'RobotoMono_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: colorBudget.textSecondary,
  },
  input: {
    flex: 1,
    minWidth: 0,
    height: '100%',
    paddingVertical: 0,
    paddingHorizontal: 6,
    fontFamily: 'RobotoMono_600SemiBold',
    fontSize: 14,
    color: colorBudget.text,
  },
  presets: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 7,
  },
  preset: {
    height: 26,
    justifyContent: 'center',
    paddingHorizontal: 9,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: colorBudget.border,
    backgroundColor: colorBudget.soft,
  },
  presetText: {
    fontFamily: 'RobotoMono_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorBudget.textSecondary,
  },
  reminder: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 36,
    marginTop: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colorBudget.border,
    backgroundColor: colorBudget.soft,
  },
  reminderText: {
    flex: 1,
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorBudget.text,
  },
  save: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    borderRadius: 22,
    backgroundColor: colorBudget.primary,
  },
  saveDimmed: {
    opacity: 0.7,
  },
  saveText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: colorBudget.white,
  },
});

import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { colorTransaction } from '../../../constants/colors';

// Kolom pencarian dan pilihan sumber email.
export default function TransactionFilter({ query, onChangeQuery, sources, source, onChangeSource }) {
  return (
    <>
      <View style={styles.search}>
        <MaterialCommunityIcons name="magnify" size={20} color={colorTransaction.textSecondary} />
        <TextInput
          value={query}
          onChangeText={onChangeQuery}
          placeholder="Cari merchant atau kategori..."
          placeholderTextColor={colorTransaction.textSecondary}
          autoCorrect={false}
          returnKeyType="search"
          style={styles.searchInput}
        />
      </View>

      <ScrollView
        horizontal
        keyboardShouldPersistTaps="handled"
        showsHorizontalScrollIndicator={false}
        style={styles.filters}
        contentContainerStyle={styles.filtersContent}
      >
        {sources.map((name) => {
          const active = name === source;
          return (
            <Pressable
              key={name}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              hitSlop={{ top: 8, bottom: 8 }}
              onPress={() => onChangeSource(name)}
              style={[styles.filter, active && styles.filterActive]}
            >
              <Text style={[styles.filterText, active && styles.filterTextActive]}>{name}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 38,
    marginTop: 12,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colorTransaction.border,
    backgroundColor: colorTransaction.white,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    paddingVertical: 0,
    fontFamily: 'Nunito_500Medium',
    fontSize: 14,
    color: colorTransaction.text,
  },
  filters: {
    flexGrow: 0,
    marginTop: 8,
    marginHorizontal: -16,
  },
  filtersContent: {
    gap: 4,
    paddingHorizontal: 16,
  },
  filter: {
    height: 28,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colorTransaction.border,
    backgroundColor: colorTransaction.white,
  },
  filterActive: {
    borderColor: colorTransaction.primary,
    backgroundColor: colorTransaction.primary,
  },
  filterText: {
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorTransaction.textSecondary,
  },
  filterTextActive: {
    fontFamily: 'Nunito_700Bold',
    color: colorTransaction.white,
  },
});

import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFonts } from 'expo-font';
import { Lexend_600SemiBold } from '@expo-google-fonts/lexend/600SemiBold';
import { Nunito_500Medium } from '@expo-google-fonts/nunito/500Medium';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { RobotoMono_500Medium } from '@expo-google-fonts/roboto-mono/500Medium';
import { RobotoMono_600SemiBold } from '@expo-google-fonts/roboto-mono/600SemiBold';

import TransactionFilter from '../components/TransactionFilter';
import TransactionList from '../components/TransactionList';
import EmptyState from '../../../components/common/EmptyState';
import Header from '../../../components/layout/Header';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import { colorTransaction } from '../../../constants/colors';
import formatCurrency from '../../../utils/formatCurrency';

// Data contoh. Ganti dengan data asli dari API atau penyimpanan lokal.
const DATA = {
  user: { name: 'Agung', avatar: null },
  period: 'Desember 2026',
  hasNotification: true,
  total: 3420000,
  receiptCount: 24,
  sources: ['myBCA', "Livin'", 'BNI Mobile'],
  days: [
    {
      label: 'Hari Ini • 30 Des',
      items: [
        { id: '1', icon: 'coffee-outline', title: 'Kopi Kenangan (QRIS)', category: 'Makanan & Minuman', time: '09:15', source: 'myBCA', amount: 28000 },
        { id: '2', icon: 'motorbike', title: 'GoRide Stasiun', category: 'Transportasi', time: '07:42', source: "Livin'", amount: 24000 },
      ],
    },
    {
      label: 'Kemarin • 29 Des',
      items: [
        { id: '3', icon: 'shopping-outline', title: 'Superindo Mingguan', category: 'Belanja', time: '18:40', source: "Livin'", amount: 245500 },
        { id: '4', icon: 'silverware-fork-knife', title: 'Warteg Bahari (QRIS)', category: 'Makanan & Minuman', time: '12:30', source: 'myBCA', amount: 32000 },
      ],
    },
    {
      label: '25 Des 2026',
      items: [
        { id: '5', icon: 'lightning-bolt-outline', title: 'Token Listrik PLN', category: 'Tagihan', time: '19:05', source: 'myBCA', amount: 200000 },
        { id: '6', icon: 'storefront-outline', title: 'Alfamart Kemang', category: 'Belanja', time: '14:20', source: 'BNI Mobile', amount: 86500 },
      ],
    },
    {
      label: '24 Des 2026',
      items: [
        { id: '7', icon: 'car-outline', title: 'SPBU Pertamina', category: 'Transportasi', time: '16:10', source: 'BNI Mobile', amount: 150000 },
        { id: '8', icon: 'movie-outline', title: 'Netflix Bulanan', category: 'Hiburan', time: '08:00', source: 'myBCA', amount: 186000 },
      ],
    },
  ],
};

const ALL = 'Semua';

export default function TransactionListScreen() {
  const [query, setQuery] = useState('');
  const [source, setSource] = useState(ALL);
  const [fontsLoaded, fontError] = useFonts({
    Lexend_600SemiBold,
    Nunito_500Medium,
    Nunito_700Bold,
    RobotoMono_500Medium,
    RobotoMono_600SemiBold,
  });

  const keyword = query.trim().toLowerCase();
  const days = DATA.days
    .map((day) => ({
      ...day,
      items: day.items
        .filter(
          (item) =>
            (source === ALL || item.source === source) &&
            `${item.title} ${item.category}`.toLowerCase().includes(keyword)
        )
        .map((item) => ({ ...item, info: `${item.time} • Email ${item.source}` })),
    }))
    .filter((day) => day.items.length > 0);

  // Jika font gagal dimuat, tetap lanjut memakai font sistem.
  if (!fontsLoaded && !fontError) {
    return <View style={styles.screen} />;
  }

  return (
    <ScreenContainer backgroundColor={colorTransaction.background}>
      <Header
        user={DATA.user}
        subtitle={DATA.period}
        title="Transaksi"
        hasNotification={DATA.hasNotification}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.summary}>
          <View style={styles.summaryLeft}>
            <Text style={styles.summaryText}>Total Tercatat (Email)</Text>
            <Text style={styles.summaryTotal} numberOfLines={1} adjustsFontSizeToFit>
              {formatCurrency(DATA.total)}
            </Text>
          </View>
          <View style={styles.summaryRight}>
            <Text style={styles.summaryCount}>{DATA.receiptCount} bukti email</Text>
            <Text style={styles.summaryText}>Otomatis dari Gmail</Text>
          </View>
        </View>

        <TransactionFilter
          query={query}
          onChangeQuery={setQuery}
          sources={[ALL, ...DATA.sources]}
          source={source}
          onChangeSource={setSource}
        />

        {days.map((day) => (
          <View key={day.label} style={styles.day}>
            <View style={styles.dayHeader}>
              <Text style={styles.dayLabel}>{day.label}</Text>
              <Text style={styles.dayTotal}>
                {formatCurrency(-day.items.reduce((sum, item) => sum + item.amount, 0))}
              </Text>
            </View>
            <TransactionList items={day.items} />
          </View>
        ))}

        {days.length === 0 && <EmptyState message="Tidak ada transaksi yang cocok." />}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colorTransaction.background,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colorTransaction.border,
    backgroundColor: colorTransaction.soft,
  },
  summaryLeft: {
    flexShrink: 1,
  },
  summaryRight: {
    alignItems: 'flex-end',
    gap: 2,
  },
  summaryText: {
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorTransaction.textSecondary,
  },
  summaryTotal: {
    marginTop: 2,
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 18,
    lineHeight: 26,
    color: colorTransaction.text,
  },
  summaryCount: {
    fontFamily: 'RobotoMono_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: colorTransaction.primary,
  },
  day: {
    marginTop: 10,
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
    paddingHorizontal: 4,
  },
  dayLabel: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: colorTransaction.textSecondary,
  },
  dayTotal: {
    fontFamily: 'RobotoMono_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorTransaction.textSecondary,
  },
});

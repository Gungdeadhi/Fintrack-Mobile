import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { Lexend_600SemiBold } from '@expo-google-fonts/lexend/600SemiBold';
import { Lexend_700Bold } from '@expo-google-fonts/lexend/700Bold';
import { Nunito_500Medium } from '@expo-google-fonts/nunito/500Medium';
import { Nunito_600SemiBold } from '@expo-google-fonts/nunito/600SemiBold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { RobotoMono_600SemiBold } from '@expo-google-fonts/roboto-mono/600SemiBold';

import { colorDashboard } from '../constants/colors';

// Data contoh. Ganti dengan data asli dari API atau penyimpanan lokal.
const DATA = {
  user: {
    name: 'Agung',
    email: 'agungadhi54@gmail.com',
    avatar: null, // contoh: require('../assets/avatar.png') atau { uri: 'https://...' }
  },
  period: 'Desember 2026',
  lastSync: '2 mnt lalu',
  hasNotification: true,
  spent: 3420000,
  budget: 5000000,
  receiptCount: 24,
  banks: ['BCA', 'Mandiri', 'BNI'],
  transactions: [
    { id: '1', icon: 'coffee-outline', title: 'Kopi Kenangan (QRIS)', info: 'Hari ini, 09:15 • Email myBCA', amount: 28000 },
    { id: '2', icon: 'shopping-outline', title: 'Superindo Mingguan', info: "Kemarin, 18:40 • Email Livin'", amount: 245500 },
    { id: '3', icon: 'lightning-bolt-outline', title: 'Token Listrik PLN', info: '25 Des • Email myBCA', amount: 200000 },
    { id: '4', icon: 'car-outline', title: 'SPBU Pertamina', info: '24 Des • Email BNI Mobile', amount: 150000 },
  ],
};

const formatRupiah = (value) =>
  `${value < 0 ? '-' : ''}Rp ${String(Math.abs(value)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;

function HeroStat({ icon, label, value }) {
  return (
    <View style={styles.heroStat}>
      <View style={styles.heroStatIcon}>
        {icon}
      </View>
      <View style={styles.flex}>
        <Text style={styles.heroStatLabel}>{label}</Text>
        <Text style={styles.heroStatValue} numberOfLines={1} adjustsFontSizeToFit>
          {value}
        </Text>
      </View>
    </View>
  );
}

function TransactionRow({ item, isFirst }) {
  return (
    <View style={[styles.row, !isFirst && styles.rowDivider]}>
      <View style={styles.rowIcon}>
        <MaterialCommunityIcons name={item.icon} size={18} color={colorDashboard.primary} />
      </View>
      <View style={styles.flex}>
        <Text style={styles.rowTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.rowInfo} numberOfLines={1}>{item.info}</Text>
      </View>
      <Text style={styles.rowAmount}>{formatRupiah(-item.amount)}</Text>
    </View>
  );
}

export default function DashboardScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [amountVisible, setAmountVisible] = useState(true);
  const [fontsLoaded, fontError] = useFonts({
    Lexend_600SemiBold,
    Lexend_700Bold,
    Nunito_500Medium,
    Nunito_600SemiBold,
    Nunito_700Bold,
    RobotoMono_600SemiBold,
  });

  const { user, spent, budget, banks, transactions } = DATA;
  const usedPercent = budget > 0 ? Math.round((spent / budget) * 100) : 0;
  const money = (value) => (amountVisible ? formatRupiah(value) : 'Rp ••••••');

  // Jika font gagal dimuat, tetap lanjut memakai font sistem.
  if (!fontsLoaded && !fontError) {
    return <View style={styles.screen} />;
  }

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        {user.avatar ? (
          <Image source={user.avatar} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarFallback]}>
            <Text style={styles.avatarInitial}>{user.name.charAt(0)}</Text>
          </View>
        )}
        <View style={styles.flex}>
          <Text style={styles.greeting} numberOfLines={1}>Halo, {user.name}</Text>
          <Text style={styles.period}>{DATA.period}</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Notifikasi" style={styles.bell}>
          <MaterialCommunityIcons name="bell-outline" size={20} color={colorDashboard.text} />
          {DATA.hasNotification && <View style={styles.bellDot} />}
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.sync}>
          <MaterialCommunityIcons name="email-check-outline" size={18} color={colorDashboard.primary} />
          <Text style={styles.syncText} numberOfLines={1}>
            {user.email} • Sinkron {DATA.lastSync}
          </Text>
          <Text style={styles.syncStatus}>Aktif</Text>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View style={styles.flex}>
              <Text style={styles.heroLabel}>Pengeluaran Bulan Ini (Email)</Text>
              <Text style={styles.heroAmount} numberOfLines={1} adjustsFontSizeToFit>
                {money(spent)}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={amountVisible ? 'Sembunyikan nominal' : 'Tampilkan nominal'}
              hitSlop={6}
              onPress={() => setAmountVisible((visible) => !visible)}
              style={styles.eye}
            >
              <MaterialCommunityIcons
                name={amountVisible ? 'eye-outline' : 'eye-off-outline'}
                size={18}
                color={colorDashboard.mint}
              />
            </Pressable>
          </View>
          <View style={styles.heroStats}>
            <HeroStat
              icon={<MaterialIcons name="receipt-long" size={18} color={colorDashboard.mint} />}
              label="Bukti Email"
              value={`${DATA.receiptCount} transaksi`}
            />
            <HeroStat
              icon={<MaterialCommunityIcons name="wallet-outline" size={18} color={colorDashboard.mint} />}
              label="Sisa Anggaran"
              value={money(budget - spent)}
            />
          </View>
        </View>

        <View style={styles.cards}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Anggaran Bulanan</Text>
              <Text style={styles.cardValue}>{usedPercent}%</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.trackFill, { width: `${Math.min(usedPercent, 100)}%` }]} />
            </View>
            <Text style={styles.cardNote}>Batas {formatRupiah(budget)}</Text>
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

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Pengeluaran dari Email</Text>
          <Pressable
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => navigation.navigate('Transactions')}
          >
            <Text style={styles.seeAll}>Lihat Semua</Text>
          </Pressable>
        </View>

        <View style={styles.list}>
          {transactions.map((item, index) => (
            <TransactionRow key={item.id} item={item} isFirst={index === 0} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: colorDashboard.background,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colorDashboard.chip,
  },
  avatarInitial: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 16,
    color: colorDashboard.primary,
  },
  greeting: {
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorDashboard.textSecondary,
  },
  period: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 15,
    lineHeight: 20,
    color: colorDashboard.text,
  },
  bell: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colorDashboard.border,
    backgroundColor: colorDashboard.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 8,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colorDashboard.notification,
  },

  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },

  // Status sinkronisasi
  sync: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colorDashboard.border,
    backgroundColor: colorDashboard.soft,
  },
  syncText: {
    flex: 1,
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorDashboard.textSecondary,
  },
  syncStatus: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: colorDashboard.primary,
  },

  // Kartu total pengeluaran
  hero: {
    marginTop: 12,
    padding: 16,
    borderRadius: 20,
    backgroundColor: colorDashboard.primary,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  heroLabel: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
    color: colorDashboard.mint,
  },
  heroAmount: {
    marginTop: 4,
    fontFamily: 'Lexend_700Bold',
    fontSize: 30,
    lineHeight: 38,
    letterSpacing: -0.6,
    color: colorDashboard.white,
  },
  eye: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colorDashboard.heroOverlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroStats: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colorDashboard.heroOverlay,
  },
  heroStat: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heroStatIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colorDashboard.heroOverlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroStatLabel: {
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorDashboard.mint,
  },
  heroStatValue: {
    fontFamily: 'RobotoMono_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: colorDashboard.white,
  },

  // Kartu anggaran dan bank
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

  // Daftar pengeluaran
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
  list: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colorDashboard.border,
    backgroundColor: colorDashboard.white,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: colorDashboard.border,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colorDashboard.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: colorDashboard.text,
  },
  rowInfo: {
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorDashboard.textSecondary,
  },
  rowAmount: {
    fontFamily: 'RobotoMono_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: colorDashboard.text,
  },
});

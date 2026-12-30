import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';

import { colorDashboard } from '../../../constants/colors';
import formatCurrency from '../../../utils/formatCurrency';

function BalanceStat({ icon, label, value }) {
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

// Kartu total pengeluaran, dengan tombol untuk menyembunyikan nominal.
export default function BalanceCard({ spent, budget, receiptCount }) {
  const [amountVisible, setAmountVisible] = useState(true);
  const money = (value) => (amountVisible ? formatCurrency(value) : 'Rp ••••••');

  return (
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
        <BalanceStat
          icon={<MaterialIcons name="receipt-long" size={18} color={colorDashboard.mint} />}
          label="Bukti Email"
          value={`${receiptCount} transaksi`}
        />
        <BalanceStat
          icon={<MaterialCommunityIcons name="wallet-outline" size={18} color={colorDashboard.mint} />}
          label="Sisa Anggaran"
          value={money(budget - spent)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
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
});

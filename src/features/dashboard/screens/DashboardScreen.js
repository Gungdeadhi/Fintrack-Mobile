import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFonts } from 'expo-font';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Lexend_600SemiBold } from '@expo-google-fonts/lexend/600SemiBold';
import { Lexend_700Bold } from '@expo-google-fonts/lexend/700Bold';
import { Nunito_500Medium } from '@expo-google-fonts/nunito/500Medium';
import { Nunito_600SemiBold } from '@expo-google-fonts/nunito/600SemiBold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { RobotoMono_600SemiBold } from '@expo-google-fonts/roboto-mono/600SemiBold';

import BalanceCard from '../components/BalanceCard';
import RecentTransactions from '../components/RecentTransactions';
import SummaryCards from '../components/SummaryCards';
import Header from '../../../components/layout/Header';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import { colorDashboard } from '../../../constants/colors';

// Data contoh. Ganti dengan data asli dari API atau penyimpanan lokal.
const DATA = {
  user: {
    name: 'Raka',
    email: 'raka.pratama@gmail.com',
    avatar: null, // contoh: require('../../../../assets/images/avatar.png') atau { uri: 'https://...' }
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

export default function DashboardScreen({ navigation }) {
  const [fontsLoaded, fontError] = useFonts({
    Lexend_600SemiBold,
    Lexend_700Bold,
    Nunito_500Medium,
    Nunito_600SemiBold,
    Nunito_700Bold,
    RobotoMono_600SemiBold,
  });

  const { user, spent, budget, banks, transactions } = DATA;

  // Jika font gagal dimuat, tetap lanjut memakai font sistem.
  if (!fontsLoaded && !fontError) {
    return <View style={styles.screen} />;
  }

  return (
    <ScreenContainer backgroundColor={colorDashboard.background}>
      <Header
        user={user}
        subtitle={`Halo, ${user.name}`}
        title={DATA.period}
        hasNotification={DATA.hasNotification}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.sync}>
          <MaterialCommunityIcons name="email-check-outline" size={18} color={colorDashboard.primary} />
          <Text style={styles.syncText} numberOfLines={1}>
            {user.email} • Sinkron {DATA.lastSync}
          </Text>
          <Text style={styles.syncStatus}>Aktif</Text>
        </View>

        <BalanceCard spent={spent} budget={budget} receiptCount={DATA.receiptCount} />
        <SummaryCards spent={spent} budget={budget} banks={banks} />
        <RecentTransactions
          transactions={transactions}
          onPressSeeAll={() => navigation.navigate('Transactions')}
        />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colorDashboard.background,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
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
});

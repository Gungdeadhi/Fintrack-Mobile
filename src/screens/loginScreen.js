import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Lexend_600SemiBold } from '@expo-google-fonts/lexend/600SemiBold';
import { Nunito_400Regular } from '@expo-google-fonts/nunito/400Regular';
import { Nunito_500Medium } from '@expo-google-fonts/nunito/500Medium';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';

import { colorLogin } from '../constants/colors';

const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export default function LoginScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [fontsLoaded, fontError] = useFonts({
    Lexend_600SemiBold,
    Nunito_400Regular,
    Nunito_500Medium,
    Nunito_700Bold,
  });

  const now = new Date();
  const period = `${MONTHS[now.getMonth()]} ${now.getFullYear()}`;

  const handleGoogleLogin = () => {
    // TODO: ganti dengan proses login Google yang sebenarnya.
    navigation.replace('MainTabs');
  };

  // Jika font gagal dimuat, tetap lanjut memakai font sistem.
  if (!fontsLoaded && !fontError) {
    return <View style={styles.screen} />;
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + 16,
            paddingBottom: Math.max(insets.bottom, 20),
          },
        ]}
      >
        <View style={styles.header}>
          <View style={styles.logo}>
            <MaterialCommunityIcons name="wallet" size={16} color={colorLogin.white} />
          </View>
          <Text style={styles.brand}>FinTrack</Text>
        </View>

        <View style={styles.main}>
          <View style={styles.badge}>
            <MaterialCommunityIcons name="shield-check" size={30} color={colorLogin.badgeIcon} />
          </View>
          <Text style={styles.title}>Masuk ke FinTrack</Text>
          <Text style={styles.description}>
            Gunakan akun Google Anda untuk mencadangkan catatan pengeluaran dan anggaran {period}{' '}
            dengan aman.
          </Text>

          <View style={styles.card}>
            <Pressable
              accessibilityRole="button"
              onPress={handleGoogleLogin}
              style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            >
              <MaterialCommunityIcons name="account-circle-outline" size={20} color={colorLogin.white} />
              <Text style={styles.buttonText}>Masuk dengan Akun Google</Text>
            </Pressable>
            <View style={styles.hint}>
              <MaterialCommunityIcons name="lock-outline" size={15} color={colorLogin.primary} />
              <Text style={styles.hintText}>Masuk instan tanpa perlu buat kata sandi baru</Text>
            </View>
          </View>
        </View>

        <Text style={styles.terms}>
          Dengan masuk, Anda menyetujui Ketentuan Layanan & Kebijakan Privasi FinTrack.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colorLogin.background,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    gap: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  logo: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colorLogin.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 15,
    lineHeight: 20,
    color: colorLogin.text,
  },
  main: {
    alignItems: 'center',
  },
  badge: {
    width: 64,
    height: 64,
    borderRadius: 24,
    backgroundColor: colorLogin.badge,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: -0.4,
    color: colorLogin.text,
    textAlign: 'center',
  },
  description: {
    maxWidth: 340,
    marginTop: 4,
    fontFamily: 'Nunito_400Regular',
    fontSize: 14,
    lineHeight: 20,
    color: colorLogin.textSecondary,
    textAlign: 'center',
  },
  card: {
    alignSelf: 'stretch',
    marginTop: 22,
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colorLogin.cardBorder,
    backgroundColor: colorLogin.card,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 44,
    borderRadius: 22,
    backgroundColor: colorLogin.primary,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: colorLogin.white,
  },
  hint: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    gap: 4,
  },
  hintText: {
    flexShrink: 1,
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.1,
    color: colorLogin.textSecondary,
  },
  terms: {
    alignSelf: 'center',
    maxWidth: 330,
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.1,
    color: colorLogin.textSecondary,
    textAlign: 'center',
  },
});

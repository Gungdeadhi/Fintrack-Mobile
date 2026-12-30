import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFonts } from 'expo-font';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Lexend_600SemiBold } from '@expo-google-fonts/lexend/600SemiBold';
import { Nunito_500Medium } from '@expo-google-fonts/nunito/500Medium';
import { Nunito_600SemiBold } from '@expo-google-fonts/nunito/600SemiBold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { RobotoMono_500Medium } from '@expo-google-fonts/roboto-mono/500Medium';

import ProfileHeader from '../components/ProfileHeader';
import ProfileMenu from '../components/ProfileMenu';
import Header from '../../../components/layout/Header';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import { colorProfile } from '../../../constants/colors';

// Data contoh. Ganti dengan data asli dari API atau penyimpanan lokal.
const DATA = {
  user: { name: 'Raka Pratama', email: 'raka.pratama@gmail.com', avatar: null },
  period: 'Desember 2026',
  hasNotification: true,
  sources: [
    { id: 'bca', icon: 'bank-outline', title: 'myBCA', info: 'bca@bca.co.id', checked: true },
    { id: 'mandiri', icon: 'bank-outline', title: "Livin' by Mandiri", info: 'notifikasi@bankmandiri.co.id', checked: true },
    { id: 'bni', icon: 'bank-outline', title: 'BNI Mobile', info: 'bni.alert@bni.co.id', checked: true },
  ],
  preferences: [
    { id: 'reminder', icon: 'bell-ring-outline', title: 'Pengingat Batas 80%', info: 'Kirim notifikasi saat anggaran menipis', checked: true },
    { id: 'hideAmount', icon: 'eye-off-outline', title: 'Sembunyikan Nominal', info: 'Tutup angka pengeluaran saat buka aplikasi', checked: false },
    { id: 'gmail', icon: 'shield-outline', title: 'Izin Gmail (Read-Only)', info: 'Hanya membaca struk transaksi bank', status: 'Aman' },
  ],
};

const toggle = (id) => (items) =>
  items.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item));

export default function ProfileScreen({ navigation }) {
  const [sources, setSources] = useState(DATA.sources);
  const [preferences, setPreferences] = useState(DATA.preferences);
  const [fontsLoaded, fontError] = useFonts({
    Lexend_600SemiBold,
    Nunito_500Medium,
    Nunito_600SemiBold,
    Nunito_700Bold,
    RobotoMono_500Medium,
  });

  const activeCount = sources.filter((item) => item.checked).length;

  const handleLogout = () => {
    // TODO: hapus token dan sesi Google di sini sebelum pindah layar.
    navigation.getParent().replace('Auth', { screen: 'Login' });
  };

  // Jika font gagal dimuat, tetap lanjut memakai font sistem.
  if (!fontsLoaded && !fontError) {
    return <View style={styles.screen} />;
  }

  return (
    <ScreenContainer backgroundColor={colorProfile.background}>
      <Header
        user={DATA.user}
        subtitle={DATA.period}
        title="Profil"
        hasNotification={DATA.hasNotification}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ProfileHeader user={DATA.user} />

        <ProfileMenu
          type="source"
          title="Sumber Email M-Banking"
          note={`${activeCount} aktif`}
          items={sources}
          onToggle={(id) => setSources(toggle(id))}
        />

        <ProfileMenu
          title="Preferensi & Keamanan"
          items={preferences}
          onToggle={(id) => setPreferences(toggle(id))}
        />

        <Pressable
          accessibilityRole="button"
          onPress={handleLogout}
          style={({ pressed }) => [styles.logout, pressed && styles.logoutPressed]}
        >
          <MaterialCommunityIcons name="logout" size={18} color={colorProfile.danger} />
          <Text style={styles.logoutText}>Keluar dari Akun Google</Text>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colorProfile.background,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 46,
    marginTop: 16,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: colorProfile.border,
    backgroundColor: colorProfile.white,
  },
  logoutPressed: {
    opacity: 0.7,
  },
  logoutText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: colorProfile.danger,
  },
});

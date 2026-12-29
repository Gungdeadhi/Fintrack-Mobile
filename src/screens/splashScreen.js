import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Lexend_700Bold } from '@expo-google-fonts/lexend/700Bold';
import { Nunito_500Medium } from '@expo-google-fonts/nunito/500Medium';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';

import { colorSplash } from '../constants/colors';

const BAR_WIDTH = 160;

/**
 * duration: lama animasi progress bar dalam milidetik.
 * onFinish: dipanggil saat progress bar penuh. Pindah ke layar berikutnya di sini.
 */
export default function SplashScreen({ duration = 2500, onFinish }) {
  const [fontsLoaded, fontError] = useFonts({
    Lexend_700Bold,
    Nunito_500Medium,
    Nunito_700Bold,
  });
  // Jika font gagal dimuat, tetap lanjut memakai font sistem.
  const ready = fontsLoaded || fontError !== null;

  const progress = useRef(new Animated.Value(0)).current;
  const onFinishRef = useRef(onFinish);
  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    if (!ready) return;
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    });
    animation.start(({ finished }) => {
      if (finished) onFinishRef.current?.();
    });
    return () => animation.stop();
  }, [ready, duration, progress]);

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-BAR_WIDTH, 0],
  });

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {ready && (
        <>
          <View style={styles.center}>
            <View style={styles.logo}>
              <MaterialCommunityIcons name="wallet" size={44} color={colorSplash.background} />
            </View>
            <Text style={styles.title}>FinTrack</Text>
            <Text style={styles.tagline}>
              Catat pengeluaran secepat kilat, pantau anggaran & arus kas tanpa ribet.
            </Text>
          </View>

          <View style={styles.footer}>
            <View style={styles.track}>
              <Animated.View style={[styles.fill, { transform: [{ translateX }] }]} />
            </View>
            <View style={styles.security}>
              <MaterialCommunityIcons name="shield-check-outline" size={14} color={colorSplash.mint} />
              <Text style={styles.securityText}>Kelola Keuangan Anda Dalam Satu Tempat</Text>
            </View>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colorSplash.background,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingBottom: 50, // konten sedikit di atas tengah layar
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: colorSplash.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 30,
    lineHeight: 38,
    letterSpacing: -0.9,
    color: colorSplash.surface,
  },
  tagline: {
    maxWidth: 280,
    marginTop: 4,
    fontFamily: 'Nunito_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: colorSplash.tagline,
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 40,
    alignItems: 'center',
  },
  track: {
    width: BAR_WIDTH,
    height: 6,
    borderRadius: 3,
    backgroundColor: colorSplash.track,
    overflow: 'hidden',
  },
  fill: {
    width: BAR_WIDTH,
    height: 6,
    borderRadius: 3,
    backgroundColor: colorSplash.mint,
  },
  security: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 11,
    gap: 4,
  },
  securityText: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.15,
    color: colorSplash.mint,
  },
});

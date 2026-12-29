// Warna khusus splash screen
export const colorSplash = {
  background: '#005139',
  surface: '#FFFFFF',
  mint: '#97E8C4',
  tagline: '#86E5BE',
  track: '#0F6B4E',
};

// Warna khusus halaman login
export const colorLogin = {
  background: '#F7FAF6',
  primary: '#005139',
  white: '#FFFFFF',
  badge: '#C9EAD8',
  badgeIcon: '#19362A',
  card: '#F1F5F0',
  cardBorder: '#D4DCD5',
  text: '#181D1A',
  textSecondary: '#404943',
};

// Warna umum: dipakai AppNavigator dan layar lainnya, misalnya colors.secondary
const colors = {
  primary: '#172554',
  secondary: '#2563EB',

  background: '#F7FAF6',
  surface: '#FFFFFF',

  textPrimary: '#0F172A',
  textSecondary: '#64748B',

  border: '#E2E8F0',

  success: '#16A34A',
  danger: '#DC2626',
  warning: '#F59E0B',

  white: '#FFFFFF',
  black: '#000000',

  // Supaya colors.colorSplash dan colors.colorLogin tetap bisa dipakai
  colorSplash,
  colorLogin,
};

export default colors;

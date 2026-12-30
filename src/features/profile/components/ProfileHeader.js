import { Image, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { colorProfile } from '../../../constants/colors';

// Kartu identitas pengguna. user: { name, email, avatar }
export default function ProfileHeader({ user }) {
  return (
    <View style={styles.card}>
      {user.avatar ? (
        <Image source={user.avatar} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.avatarFallback]}>
          <Text style={styles.avatarInitial}>{user.name.charAt(0)}</Text>
        </View>
      )}
      <View style={styles.texts}>
        <Text style={styles.name} numberOfLines={1}>{user.name}</Text>
        <Text style={styles.email} numberOfLines={1}>{user.email}</Text>
        <View style={styles.badge}>
          <MaterialCommunityIcons name="check-decagram-outline" size={14} color={colorProfile.badgeText} />
          <Text style={styles.badgeText}>Akun Google Terhubung</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 109,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colorProfile.border,
    backgroundColor: colorProfile.white,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  avatarFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colorProfile.badge,
  },
  avatarInitial: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 22,
    color: colorProfile.primary,
  },
  texts: {
    flex: 1,
    alignItems: 'flex-start',
  },
  name: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 18,
    lineHeight: 26,
    color: colorProfile.text,
  },
  email: {
    marginTop: 2,
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorProfile.textSecondary,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
    paddingHorizontal: 8,
    paddingVertical: 1,
    borderRadius: 10,
    backgroundColor: colorProfile.badge,
  },
  badgeText: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 12,
    lineHeight: 17,
    letterSpacing: 0.2,
    color: colorProfile.badgeText,
  },
});

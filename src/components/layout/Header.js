import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { colorComponent } from '../../constants/colors';

// Header atas: foto, dua baris teks, dan tombol notifikasi.
// Font dimuat oleh layar yang memakainya: Lexend_600SemiBold dan Nunito_500Medium.
export default function Header({ user, subtitle, title, hasNotification, onPressNotification }) {
  return (
    <View style={styles.header}>
      {user.avatar ? (
        <Image source={user.avatar} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.avatarFallback]}>
          <Text style={styles.avatarInitial}>{user.name.charAt(0)}</Text>
        </View>
      )}
      <View style={styles.texts}>
        <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Notifikasi"
        onPress={onPressNotification}
        style={styles.bell}
      >
        <MaterialCommunityIcons name="bell-outline" size={20} color={colorComponent.text} />
        {hasNotification && <View style={styles.bellDot} />}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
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
    backgroundColor: colorComponent.avatar,
  },
  avatarInitial: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 16,
    color: colorComponent.primary,
  },
  texts: {
    flex: 1,
  },
  subtitle: {
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorComponent.textSecondary,
  },
  title: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 15,
    lineHeight: 20,
    color: colorComponent.text,
  },
  bell: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colorComponent.border,
    backgroundColor: colorComponent.soft,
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
    backgroundColor: colorComponent.notification,
  },
});

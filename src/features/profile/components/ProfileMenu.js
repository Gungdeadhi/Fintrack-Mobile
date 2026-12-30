import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { colorProfile } from '../../../constants/colors';

// Satu bagian menu: judul, catatan di kanan (opsional), dan daftar baris.
// items: [{ id, icon, title, info, checked }] untuk baris yang bisa dicentang,
//        [{ id, icon, title, info, status }] untuk baris yang hanya menampilkan status.
// type "source": ikon dalam kotak dan info berupa alamat email.
export default function ProfileMenu({ title, note, items, type, onToggle }) {
  const isSource = type === 'source';

  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {note && <Text style={styles.note}>{note}</Text>}
      </View>

      <View style={styles.list}>
        {items.map((item, index) => {
          const checkable = item.checked !== undefined;
          return (
            <Pressable
              key={item.id}
              accessibilityRole={checkable ? 'checkbox' : 'text'}
              accessibilityLabel={`${item.title}. ${item.info}`}
              aria-checked={checkable ? item.checked : undefined}
              disabled={!checkable}
              onPress={() => onToggle(item.id)}
              style={[styles.row, index > 0 && styles.rowDivider]}
            >
              <View style={isSource && styles.iconBox}>
                <MaterialCommunityIcons
                  name={item.icon}
                  size={isSource ? 18 : 20}
                  color={colorProfile.primary}
                />
              </View>
              <View style={styles.texts}>
                <Text style={styles.rowTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={[styles.rowInfo, isSource && styles.rowInfoMono]} numberOfLines={1}>
                  {item.info}
                </Text>
              </View>
              {checkable ? (
                <MaterialCommunityIcons
                  name={item.checked ? 'check-circle' : 'checkbox-blank-circle-outline'}
                  size={20}
                  color={item.checked ? colorProfile.primary : colorProfile.border}
                />
              ) : (
                <Text style={styles.status}>{item.status}</Text>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 4,
    paddingHorizontal: 4,
  },
  title: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 15,
    lineHeight: 20,
    color: colorProfile.text,
  },
  note: {
    fontFamily: 'RobotoMono_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorProfile.primary,
  },
  list: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colorProfile.border,
    backgroundColor: colorProfile.white,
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
    borderTopColor: colorProfile.border,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colorProfile.soft,
  },
  texts: {
    flex: 1,
  },
  rowTitle: {
    fontFamily: 'Nunito_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: colorProfile.text,
  },
  rowInfo: {
    fontFamily: 'Nunito_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: colorProfile.textSecondary,
  },
  rowInfoMono: {
    fontFamily: 'RobotoMono_500Medium',
  },
  status: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: colorProfile.primary,
  },
});

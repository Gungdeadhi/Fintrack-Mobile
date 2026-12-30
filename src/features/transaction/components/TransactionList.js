import { StyleSheet, View } from 'react-native';

import TransactionCard from './TransactionCard';
import { colorComponent } from '../../../constants/colors';

// Kartu berisi daftar transaksi. items: [{ id, icon, title, info, amount }]
export default function TransactionList({ items }) {
  return (
    <View style={styles.list}>
      {items.map((item, index) => (
        <TransactionCard key={item.id} item={item} showDivider={index > 0} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colorComponent.border,
    backgroundColor: colorComponent.white,
    overflow: 'hidden',
  },
});

import { StyleSheet, Text } from 'react-native';

import { colorComponent } from '../../constants/colors';

export default function EmptyState({ message }) {
  return <Text style={styles.message}>{message}</Text>;
}

const styles = StyleSheet.create({
  message: {
    marginTop: 32,
    fontFamily: 'Nunito_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: colorComponent.textSecondary,
    textAlign: 'center',
  },
});

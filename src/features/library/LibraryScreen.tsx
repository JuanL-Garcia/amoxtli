import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export function LibraryScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <Text accessibilityRole="header" style={styles.title}>Biblioteca</Text>
      <Text style={styles.message}>Aún no hay obras en tu biblioteca.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: '#f8f9fc',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#172033',
  },
  message: {
    marginTop: 12,
    fontSize: 16,
    color: '#475569',
  },
});

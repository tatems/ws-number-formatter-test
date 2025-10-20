import { StyleSheet, View, Text } from 'react-native';

export function DocumentationSection() {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Common Locales:</Text>
      <Text style={styles.docText}>
        en-US, de-DE, ja-JP, en-GB, fr-FR, es-ES
      </Text>

      <Text style={styles.sectionTitle}>Common Currencies:</Text>
      <Text style={styles.docText}>
        USD, EUR, JPY, GBP, CHF, CAD
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 8,
    color: '#333',
  },
  docText: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
    fontFamily: 'monospace',
  },
});

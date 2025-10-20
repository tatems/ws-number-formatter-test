import { StyleSheet, View, Text } from 'react-native';

type Props = {
  decimalResult: string;
  currencyResult: string;
  error: string;
};

export function ResultsSection({ decimalResult, currencyResult, error }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Results:</Text>

      <View style={styles.resultContainer}>
        <Text style={styles.resultLabel}>Decimal Format:</Text>
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>
            {decimalResult || 'Click "Format Numbers" to see result'}
          </Text>
        </View>
      </View>

      <View style={styles.resultContainer}>
        <Text style={styles.resultLabel}>Currency Format:</Text>
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>
            {currencyResult || 'Click "Format Numbers" to see result'}
          </Text>
        </View>
      </View>

      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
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
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#333',
  },
  resultContainer: {
    marginBottom: 16,
  },
  resultLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  resultBox: {
    backgroundColor: '#f0f9ff',
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 8,
    padding: 14,
    minHeight: 50,
    justifyContent: 'center',
  },
  resultText: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: '500',
  },
  errorContainer: {
    backgroundColor: '#fff5f5',
    borderWidth: 1,
    borderColor: '#ff4444',
    borderRadius: 8,
    padding: 14,
    marginTop: 8,
  },
  errorText: {
    color: '#ff4444',
    fontSize: 14,
  },
});

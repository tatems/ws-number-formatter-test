import { StyleSheet, View, Text, TextInput } from 'react-native';

type Props = {
  value: string;
  locale: string;
  currency: string;
  onValueChange: (value: string) => void;
  onLocaleChange: (locale: string) => void;
  onCurrencyChange: (currency: string) => void;
};

export function InputSection({
  value,
  locale,
  currency,
  onValueChange,
  onLocaleChange,
  onCurrencyChange,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Input:</Text>

      <Text style={styles.label}>Value (as string)</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onValueChange}
        placeholder="1234567.89"
        placeholderTextColor="#999"
      />

      <Text style={styles.label}>Locale</Text>
      <TextInput
        style={styles.input}
        value={locale}
        onChangeText={onLocaleChange}
        placeholder="en-US"
        placeholderTextColor="#999"
      />

      <Text style={styles.label}>Currency Code</Text>
      <TextInput
        style={styles.input}
        value={currency}
        onChangeText={onCurrencyChange}
        placeholder="USD"
        placeholderTextColor="#999"
      />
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
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 6,
    marginTop: 8,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    backgroundColor: '#fafafa',
    marginBottom: 4,
  },
});

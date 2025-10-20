import { StyleSheet, View, Text, TextInput, TouchableOpacity } from 'react-native';

type Props = {
  minFractionDigits: string;
  maxFractionDigits: string;
  useGrouping: boolean;
  onMinFractionDigitsChange: (value: string) => void;
  onMaxFractionDigitsChange: (value: string) => void;
  onUseGroupingToggle: () => void;
};

export function OptionsSection({
  minFractionDigits,
  maxFractionDigits,
  useGrouping,
  onMinFractionDigitsChange,
  onMaxFractionDigitsChange,
  onUseGroupingToggle,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Options:</Text>

      <Text style={styles.label}>Min Fraction Digits (optional)</Text>
      <TextInput
        style={styles.input}
        value={minFractionDigits}
        onChangeText={onMinFractionDigitsChange}
        placeholder="Leave empty for default"
        placeholderTextColor="#999"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Max Fraction Digits (optional)</Text>
      <TextInput
        style={styles.input}
        value={maxFractionDigits}
        onChangeText={onMaxFractionDigitsChange}
        placeholder="Leave empty for default"
        placeholderTextColor="#999"
        keyboardType="numeric"
      />

      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={onUseGroupingToggle}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, useGrouping && styles.checkboxChecked]}>
          {useGrouping && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={styles.checkboxLabel}>Use Grouping (e.g., 1,234)</Text>
      </TouchableOpacity>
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
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 4,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  checkboxChecked: {
    backgroundColor: '#007AFF',
  },
  checkmark: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#555',
  },
});

import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';

export type TestCase = {
  name: string;
  value: string;
  locale: string;
  currency: string;
};

export const TEST_CASES: TestCase[] = [
  { name: 'US Dollar', value: '1234567.89', locale: 'en-US', currency: 'USD' },
  { name: 'Euro (German)', value: '1234567.89', locale: 'de-DE', currency: 'EUR' },
  { name: 'Japanese Yen', value: '1234567.89', locale: 'ja-JP', currency: 'JPY' },
  { name: 'High Precision', value: '123456789.123456789', locale: 'en-US', currency: 'USD' },
  { name: 'British Pound', value: '9876.54', locale: 'en-GB', currency: 'GBP' },
];

type Props = {
  onLoadTestCase: (testCase: TestCase) => void;
};

export function QuickTestCases({ onLoadTestCase }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Quick Test Cases:</Text>
      <View style={styles.testCasesContainer}>
        {TEST_CASES.map((testCase) => (
          <TouchableOpacity
            key={testCase.name}
            style={styles.chip}
            onPress={() => onLoadTestCase(testCase)}
            activeOpacity={0.7}
          >
            <Text style={styles.chipText}>{testCase.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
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
    marginBottom: 12,
    color: '#333',
  },
  testCasesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 8,
  },
  chipText: {
    color: 'white',
    fontSize: 13,
    fontWeight: '600',
  },
});

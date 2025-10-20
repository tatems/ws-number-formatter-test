import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { NativeNumberFormatter } from "./modules/native-number-formatter";

type TestCase = {
  name: string;
  value: string;
  locale: string;
  currency: string;
};

const TEST_CASES: TestCase[] = [
  { name: "US Dollar", value: "1234567.89", locale: "en-US", currency: "USD" },
  {
    name: "Euro (German)",
    value: "1234567.89",
    locale: "de-DE",
    currency: "EUR",
  },
  {
    name: "Japanese Yen",
    value: "1234567.89",
    locale: "ja-JP",
    currency: "JPY",
  },
  {
    name: "High Precision",
    value: "123456789.123456789",
    locale: "en-US",
    currency: "USD",
  },
  { name: "British Pound", value: "9876.54", locale: "en-GB", currency: "GBP" },
];

export default function App() {
  const [value, setValue] = useState("1234567.89");
  const [locale, setLocale] = useState("en-US");
  const [currency, setCurrency] = useState("USD");
  const [minFractionDigits, setMinFractionDigits] = useState("");
  const [maxFractionDigits, setMaxFractionDigits] = useState("");
  const [useGrouping, setUseGrouping] = useState(true);

  const [decimalResult, setDecimalResult] = useState("");
  const [currencyResult, setCurrencyResult] = useState("");
  const [error, setError] = useState("");

  const formatNumber = () => {
    setError("");
    setDecimalResult("");
    setCurrencyResult("");

    try {
      // Build options
      const options: any = {
        useGrouping,
      };
      if (minFractionDigits) {
        options.minimumFractionDigits = parseInt(minFractionDigits, 10);
      }
      if (maxFractionDigits) {
        options.maximumFractionDigits = parseInt(maxFractionDigits, 10);
      }

      // Format decimal
      try {
        const decimal = NativeNumberFormatter.formatDecimal(
          value,
          locale,
          options
        );
        setDecimalResult(decimal);
      } catch (e: any) {
        setError((prev) => prev + `Decimal Error: ${e.message}\n`);
      }

      // Format currency
      try {
        const currencyOptions = { ...options };
        delete currencyOptions.useGrouping;
        const currencyFormatted = NativeNumberFormatter.formatCurrency(
          value,
          currency,
          locale,
          currencyOptions
        );
        setCurrencyResult(currencyFormatted);
      } catch (e: any) {
        setError((prev) => prev + `Currency Error: ${e.message}\n`);
      }
    } catch (e: any) {
      setError(`Error: ${e.message}`);
    }
  };

  const loadTestCase = (testCase: TestCase) => {
    setValue(testCase.value);
    setLocale(testCase.locale);
    setCurrency(testCase.currency);
    setMinFractionDigits("");
    setMaxFractionDigits("");
    setUseGrouping(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>Number Formatter Test</Text>

        {/* Quick Test Cases */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Test Cases:</Text>
          <View style={styles.testCasesContainer}>
            {TEST_CASES.map((testCase) => (
              <TouchableOpacity
                key={testCase.name}
                style={styles.testCaseButton}
                onPress={() => loadTestCase(testCase)}
              >
                <Text style={styles.testCaseText}>{testCase.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Input Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Input:</Text>

          <Text style={styles.label}>Value (as string):</Text>
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={setValue}
            placeholder="1234567.89"
          />

          <Text style={styles.label}>Locale:</Text>
          <TextInput
            style={styles.input}
            value={locale}
            onChangeText={setLocale}
            placeholder="en-US"
          />

          <Text style={styles.label}>Currency Code:</Text>
          <TextInput
            style={styles.input}
            value={currency}
            onChangeText={setCurrency}
            placeholder="USD"
          />
        </View>

        {/* Options Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Options:</Text>

          <Text style={styles.label}>Min Fraction Digits (optional):</Text>
          <TextInput
            style={styles.input}
            value={minFractionDigits}
            onChangeText={setMinFractionDigits}
            placeholder="Leave empty for default"
            keyboardType="numeric"
          />

          <Text style={styles.label}>Max Fraction Digits (optional):</Text>
          <TextInput
            style={styles.input}
            value={maxFractionDigits}
            onChangeText={setMaxFractionDigits}
            placeholder="Leave empty for default"
            keyboardType="numeric"
          />

          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => setUseGrouping(!useGrouping)}
          >
            <View
              style={[styles.checkbox, useGrouping && styles.checkboxChecked]}
            >
              {useGrouping && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.checkboxLabel}>Use Grouping (e.g., 1,234)</Text>
          </TouchableOpacity>
        </View>

        {/* Format Button */}
        <TouchableOpacity style={styles.formatButton} onPress={formatNumber}>
          <Text style={styles.formatButtonText}>Format Numbers</Text>
        </TouchableOpacity>

        {/* Results Section */}
        <View style={styles.section}>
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

        {/* Documentation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Common Locales:</Text>
          <Text style={styles.docText}>
            en-US, de-DE, ja-JP, en-GB, fr-FR, es-ES
          </Text>

          <Text style={styles.sectionTitle}>Common Currencies:</Text>
          <Text style={styles.docText}>USD, EUR, JPY, GBP, CHF, CAD</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  section: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
    color: "#333",
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 6,
    marginTop: 8,
    color: "#555",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    backgroundColor: "#fafafa",
  },
  testCasesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  testCaseButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  testCaseText: {
    color: "white",
    fontSize: 12,
    fontWeight: "500",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: "#007AFF",
    borderRadius: 4,
    marginRight: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    backgroundColor: "#007AFF",
  },
  checkmark: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  checkboxLabel: {
    fontSize: 14,
    color: "#555",
  },
  formatButton: {
    backgroundColor: "#34C759",
    padding: 18,
    borderRadius: 12,
    marginBottom: 20,
    marginHorizontal: 0,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  formatButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  resultContainer: {
    marginBottom: 16,
  },
  resultLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  resultBox: {
    backgroundColor: "#f0f9ff",
    borderWidth: 1,
    borderColor: "#007AFF",
    borderRadius: 6,
    padding: 12,
    minHeight: 50,
    justifyContent: "center",
  },
  resultText: {
    fontSize: 18,
    color: "#007AFF",
    fontWeight: "500",
  },
  errorContainer: {
    backgroundColor: "#fff5f5",
    borderWidth: 1,
    borderColor: "#ff4444",
    borderRadius: 6,
    padding: 12,
    marginTop: 8,
  },
  errorText: {
    color: "#ff4444",
    fontSize: 14,
  },
  docText: {
    fontSize: 12,
    color: "#666",
    marginBottom: 8,
    fontFamily: "monospace",
  },
});

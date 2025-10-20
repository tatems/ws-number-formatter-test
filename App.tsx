import { useState } from "react";
import { StyleSheet, ScrollView, View, Text } from "react-native";
import { NativeNumberFormatter } from "./modules/native-number-formatter";
import { QuickTestCases, TestCase } from "./components/QuickTestCases";
import { InputSection } from "./components/InputSection";
import { OptionsSection } from "./components/OptionsSection";
import { FormatButton } from "./components/FormatButton";
import { ResultsSection } from "./components/ResultsSection";
import { DocumentationSection } from "./components/DocumentationSection";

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
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>Number Formatter Test</Text>

        <QuickTestCases onLoadTestCase={loadTestCase} />

        <InputSection
          value={value}
          locale={locale}
          currency={currency}
          onValueChange={setValue}
          onLocaleChange={setLocale}
          onCurrencyChange={setCurrency}
        />

        <OptionsSection
          minFractionDigits={minFractionDigits}
          maxFractionDigits={maxFractionDigits}
          useGrouping={useGrouping}
          onMinFractionDigitsChange={setMinFractionDigits}
          onMaxFractionDigitsChange={setMaxFractionDigits}
          onUseGroupingToggle={() => setUseGrouping(!useGrouping)}
        />

        <FormatButton onPress={formatNumber} />

        <ResultsSection
          decimalResult={decimalResult}
          currencyResult={currencyResult}
          error={error}
        />

        <DocumentationSection />
      </ScrollView>
    </View>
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
});

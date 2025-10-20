# Number Formatter Expo Module - Technical Interview

Welcome! In this interview, you'll be implementing a native number formatting module for Expo using Expo Modules API.

## The Problem

We need a native module that provides high-precision number and currency formatting. JavaScript's `Number` type has precision limitations (53-bit), so we want to leverage native formatting capabilities on Android.

## Your Task

Implement an Expo Module that exposes two methods:

1. **`formatDecimal`** - Format numbers with locale-specific decimal formatting
2. **`formatCurrency`** - Format currency values with proper symbols and formatting

## What's Already Done

We've set up the boilerplate so you can focus on the implementation:

- ✅ Expo project with local module structure
- ✅ TypeScript definitions with method signatures
- ✅ Android module skeleton with TODO comments
- ✅ Test UI to verify your implementation
- ✅ Module configuration

## Project Structure

```
modules/number-formatter/
  ├── index.ts                    # TypeScript API (your interface)
  ├── src/NumberFormatterModule.ts  # Native module wrapper
  └── android/src/main/java/.../
      └── NumberFormatterModule.kt  # Your implementation goes here
App.tsx                           # Test UI ready to use
```

## Requirements

### Method 1: `formatDecimal`

**Signature:**

```typescript
formatDecimal(
  value: string,           // e.g., "1234567.89"
  locale: string,          // e.g., "en-US", "de-DE"
  options?: {
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
    useGrouping?: boolean;
  }
): string
```

**Examples:**

- Input: `"1234567.89"`, `"en-US"` → Output: `"1,234,567.89"`
- Input: `"1234567.89"`, `"de-DE"` → Output: `"1.234.567,89"`

### Method 2: `formatCurrency`

**Signature:**

```typescript
formatCurrency(
  value: string,           // e.g., "1234567.89"
  currencyCode: string,    // e.g., "USD", "EUR", "JPY"
  locale: string,          // e.g., "en-US", "de-DE"
  options?: {
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
  }
): string
```

**Examples:**

- Input: `"1234567.89"`, `"USD"`, `"en-US"` → Output: `"$1,234,567.89"`
- Input: `"1234567.89"`, `"EUR"`, `"de-DE"` → Output: `"1.234.567,89 €"`
- Input: `"1234567.89"`, `"JPY"`, `"ja-JP"` → Output: `"¥1,234,568"` (no decimals)

## Key Considerations

**Precision:**

- Value comes as a `string` to preserve precision
- Use `BigDecimal` on Android (not `Double`)

**Performance:**

- These should be **synchronous** methods
- Formatting is fast enough to be synchronous

**Error Handling:**

- Invalid locales (e.g., `"invalid"`)
- Invalid currency codes (e.g., `"XYZ"`)
- Invalid number strings (e.g., `"not a number"`)
- Throw exceptions with helpful error messages

**Locale Parsing:**

- Handle different formats: `"en-US"`, `"en_US"`, `"en"`
- Create appropriate `Locale` objects

## Getting Started

### 1. Look at the Module Definition

Open `modules/number-formatter/src/NumberFormatterModule.ts` to see the module interface.

### 2. Implement the Android Side

Open `modules/number-formatter/android/src/main/java/expo/modules/numberformatter/NumberFormatterModule.kt`

You'll see two TODO methods. Implement them using:

- `NumberFormat.getNumberInstance(locale)` for decimals
- `NumberFormat.getCurrencyInstance(locale)` for currency
- `DecimalFormat` for additional configuration
- `BigDecimal` for parsing the value string

**Expo Modules API:**

- Use `@Function` annotation for methods
- Use `@Name` for custom function names if needed
- Methods are synchronous by default
- Use `Exception` for error throwing (Expo handles conversion)

### 3. Test Your Implementation

Run the app:

```bash
npx expo run:android
```

Use the test UI to try different values, locales, and currencies.

### 4. (Optional) Add JavaScript Validation

If time permits, enhance `modules/number-formatter/index.ts` with:

- Input validation
- Better error messages
- Default parameter values
- Helper functions

## Test Cases to Try

Use these in the test UI:

1. **Basic US formatting:**

   - Value: `1234567.89`, Locale: `en-US`, Currency: `USD`

2. **European formatting:**

   - Value: `1234567.89`, Locale: `de-DE`, Currency: `EUR`

3. **Japanese Yen (no decimals):**

   - Value: `1234567.89`, Locale: `ja-JP`, Currency: `JPY`

4. **High precision:**

   - Value: `123456789.123456789` - Does it maintain precision?

5. **Edge cases:**
   - Try invalid inputs to test error handling

## Helpful Resources

**Android APIs:**

- [`NumberFormat`](https://developer.android.com/reference/java/text/NumberFormat) - Base formatting class
- [`DecimalFormat`](https://developer.android.com/reference/java/text/DecimalFormat) - Configurable number formatting
- [`Locale`](https://developer.android.com/reference/java/util/Locale) - Locale handling
- [`BigDecimal`](https://developer.android.com/reference/java/math/BigDecimal) - High-precision decimals

**Expo:**

- [Expo Modules API](https://docs.expo.dev/modules/overview/) - Creating native modules
- [Expo Module API Reference](https://docs.expo.dev/modules/module-api/) - Annotations and types

## Building and Running

**First time:**

```bash
npm install
npx expo prebuild
npx expo run:android
```

**After making native changes:**

```bash
# Rebuild from command line
npx expo run:android

# Or use development build
npx expo start --dev-client
```

**Development tips:**

- Use `npx expo start --dev-client` for faster iteration
- Native changes require a rebuild
- JavaScript changes hot reload automatically

## Expo Modules vs Turbo Modules

If you're familiar with React Native Turbo Modules, here are the key differences:

**Similarities:**

- Both create native modules for React Native
- Both use modern architecture
- Both support synchronous methods

**Differences:**

- Expo uses `@Function` annotations instead of `@ReactMethod`
- No need for manual codegen in Expo
- Expo handles type marshalling automatically
- Simpler setup and configuration

## Questions?

Feel free to ask:

- Clarifying questions about requirements
- Questions about the existing setup
- For hints if you're stuck
- About tradeoffs between different approaches
- Differences between Expo Modules and other approaches

## What We're Looking For

- **Working code** that handles the basic requirements
- **Error handling** for edge cases
- **Proper use** of Android APIs (`BigDecimal`, locale handling)
- **Understanding** of when and why to use native modules
- **Communication** - talk through your approach as you work
- **Familiarity** with Expo Modules API (or ability to learn quickly)

Good luck! We're excited to see your implementation.

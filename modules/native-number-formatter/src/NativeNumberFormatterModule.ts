import { NativeModule, requireNativeModule } from 'expo';

declare class NativeNumberFormatterModule extends NativeModule<{}> {
  formatDecimal(value: string, locale?: string, options?: Record<string, any>): string;
  formatCurrency(value: string, currencyCode: string, locale?: string, options?: Record<string, any>): string;
}

// This call loads the native module object from the JSI.
export const NativeNumberFormatter = requireNativeModule<NativeNumberFormatterModule>('NativeNumberFormatter');

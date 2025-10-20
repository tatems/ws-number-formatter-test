import { NativeModule, requireNativeModule } from 'expo';

import { NativeNumberFormatterModuleEvents } from './NativeNumberFormatter.types';

declare class NativeNumberFormatterModule extends NativeModule<NativeNumberFormatterModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<NativeNumberFormatterModule>('NativeNumberFormatter');

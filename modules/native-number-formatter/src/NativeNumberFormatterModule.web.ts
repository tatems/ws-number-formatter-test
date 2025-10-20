import { registerWebModule, NativeModule } from 'expo';

import { ChangeEventPayload } from './NativeNumberFormatter.types';

type NativeNumberFormatterModuleEvents = {
  onChange: (params: ChangeEventPayload) => void;
}

class NativeNumberFormatterModule extends NativeModule<NativeNumberFormatterModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
};

export default registerWebModule(NativeNumberFormatterModule, 'NativeNumberFormatterModule');

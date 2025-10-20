import { requireNativeView } from 'expo';
import * as React from 'react';

import { NativeNumberFormatterViewProps } from './NativeNumberFormatter.types';

const NativeView: React.ComponentType<NativeNumberFormatterViewProps> =
  requireNativeView('NativeNumberFormatter');

export default function NativeNumberFormatterView(props: NativeNumberFormatterViewProps) {
  return <NativeView {...props} />;
}

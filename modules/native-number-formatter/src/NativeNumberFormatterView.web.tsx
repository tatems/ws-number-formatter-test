import * as React from 'react';

import { NativeNumberFormatterViewProps } from './NativeNumberFormatter.types';

export default function NativeNumberFormatterView(props: NativeNumberFormatterViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}

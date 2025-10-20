// Reexport the native module. On web, it will be resolved to NativeNumberFormatterModule.web.ts
// and on native platforms to NativeNumberFormatterModule.ts
export { default } from './src/NativeNumberFormatterModule';
export { default as NativeNumberFormatterView } from './src/NativeNumberFormatterView';
export * from  './src/NativeNumberFormatter.types';

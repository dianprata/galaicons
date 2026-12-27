import { createColorScheme, createLocalStorage } from '@ui-sdk/core';

// Shared by the pre-paint script and the interactive UI SDK control.
export const theme = createColorScheme({
  global: true,
  storage: createLocalStorage('galaicons.theme'),
});

import { fonts } from './fonts';
import type { Theme } from './types';

export const AppDefaultTheme: Theme = {
  dark: true,
  colors: {
    primary: 'rgb(10, 132, 255)',
    background: 'rgba(255, 255, 255, 1)',
    card: 'rgb(18, 18, 18)',
    text: 'rgb(1, 1, 1)',
    border: 'rgb(39, 39, 41)',
    notification: 'rgb(255, 69, 58)',
  },
  fonts,
};

import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const AkinEarthyPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#faf7f2',
      100: '#f3ede3',
      200: '#e4d3b9',
      300: '#d1be9f',
      400: '#c1b299',
      500: '#6f5b43',
      600: '#584733',
      700: '#473928',
      800: '#352a1e',
      900: '#261e15',
      950: '#17120c',
    },
    colorScheme: {
      light: {
        primary: {
          color: '#6f5b43',
          contrastColor: '#fbf6f0',
          hoverColor: '#584733',
          activeColor: '#473928',
        },
        surface: {
          0: '#ffffff',
          50: '#faf7f2',
          100: '#f3ede3',
          200: '#e5dccf',
          300: '#d3c5b1',
          400: '#b3a38c',
          500: '#847a6e',
          600: '#665d53',
          700: '#4a433b',
          800: '#2e2923',
          900: '#1e1a16',
          950: '#12100d',
        },
      },
      dark: {
        primary: {
          color: '#c1b299',
          contrastColor: '#171512',
          hoverColor: '#d4c6af',
          activeColor: '#e4d3b9',
        },
        surface: {
          0: '#f5efe6',
          50: '#e8dfd2',
          100: '#dcd3c6',
          200: '#aea394',
          300: '#8c8274',
          400: '#6b6257',
          500: '#4a4137',
          600: '#3a3228',
          700: '#2e2923',
          800: '#211e1a',
          900: '#1c1915',
          950: '#171512',
        },
      },
    },
  },
});

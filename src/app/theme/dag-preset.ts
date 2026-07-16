import { definePreset } from '@primeng/themes';
import Aura from '@primeng/themes/aura';

/** Values mirror src/app/theme/_tokens.scss — CSS variables remain the brand source of truth. */
export const DagPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#ecefec', 100: '#d6dfd7', 200: '#b4c7b7', 300: '#91ad95',
      400: '#648167', 500: '#3d6141', 600: '#345338', 700: '#2b452e',
      800: '#233a27', 900: '#17281a', 950: '#0d180f',
    },
    colorScheme: { light: { surface: { 0: '#ffffff', 50: '#f7f8f7', 100: '#ecefec' } } },
    focusRing: { width: '2px', style: 'solid', color: '#008d10', offset: '2px' },
  },
});

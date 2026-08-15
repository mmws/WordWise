/**
 * WordWise palette, mirrored from the web app's tailwind.config.js so both
 * clients render the same colors. WordWise is dark-only by design, so the
 * light and dark entries are intentionally identical.
 */

import '@/global.css';

import { Platform } from 'react-native';

const palette = {
  text: '#f5f0e8',
  textSecondary: '#c8bfb0',
  textMuted: '#8a8070',
  background: '#0a0908',
  backgroundElement: '#141210',
  backgroundSelected: '#1e1a17',
  border: '#2e2824',
  amber: '#d4a24c',
  amberSoft: '#e8c278',
  amberDim: '#8a6220',
  forest: '#2d5a4e',
  forestLight: '#3d7a6a',
} as const;

export const Colors = {
  light: palette,
  dark: palette,
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

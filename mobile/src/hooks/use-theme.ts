/**
 * WordWise is dark-only, so this always resolves to the single palette.
 * Kept as a hook so screens can stay agnostic if a light mode is ever added.
 */

import { Colors } from '@/constants/theme';

export function useTheme() {
  return Colors.dark;
}

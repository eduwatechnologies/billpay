/**
 * The single source of truth for the lime + black fintech identity.
 * Tailwind mirrors these values in `tailwind.config.js`; use `Colors` when a
 * raw value is needed (icons, navigators, reanimated styles).
 */
export const Colors = {
  primary: '#B6E000',
  primaryDark: '#8EAF00',
  primarySoft: '#F1F7D2',

  background: '#EBEBEB',
  surface: '#FAFAFA',
  card: '#FFFFFF',

  black: '#111111',
  white: '#FFFFFF',

  text: '#111111',
  textSecondary: '#777777',

  success: '#84A900',
  danger: '#DC4545',
  border: '#E0E0E0',
} as const;

/** Corner radii used across the app for a consistent, premium feel. */
export const Radius = {
  card: 24,
  control: 16,
  input: 14,
} as const;

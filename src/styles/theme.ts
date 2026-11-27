export const theme = {
  light: {
    primary: '#4F46E5',
    secondary: '#6B7280',
    accent: '#8B5CF6',
    bg: {
      primary: '#FFFFFF',
      secondary: '#F9FAFB',
      tertiary: '#F3F4F6',
    },
    text: {
      primary: '#111827',
      secondary: '#4B5563',
      tertiary: '#6B7280',
      inverse: '#FFFFFF',
    },
    border: {
      primary: '#E5E7EB',
      secondary: '#D1D5DB',
    },
    nav: {
      bg: 'rgba(255, 255, 255, 0.8)',
      bubble: '#e1e1e3',
      text: '#4B5563',
      textHover: '#111827',
    },
  },
  dark: {
    primary: '#818CF8',
    secondary: '#9CA3AF',
    accent: '#A78BFA',
    bg: {
      primary: '#000000',
      secondary: '#222222',
      tertiary: '#818CF8',
    },
    text: {
      primary: '#F9FAFB',
      secondary: '#D1D5DB',
      tertiary: '#9CA3AF',
      inverse: '#111827',
    },
    border: {
      primary: '#374151',
      secondary: '#4B5563',
    },
    nav: {
      bg: 'rgba(0, 0, 0, 0.8)',
      bubble: '#222222',
      text: '#9CA3AF',
      textHover: '#F9FAFB',
    },
  },
} as const;

export type ThemeTokens = (typeof theme)['light'] | (typeof theme)['dark'];

/** 与 design-system/figma/tokens.json 同步，供演示页引用 */
export const designTokens = {
  version: '1.0.0',
  typography: {
    fontFamily: { sans: 'IBM Plex Sans', mono: 'IBM Plex Mono' },
  },
  layout: {
    phoneWidth: 390,
    phoneHeight: 812,
    headerHeight: 48,
    tabBarHeight: 56,
    minTouchTarget: 44,
  },
  radius: { sm: 6, md: 10, lg: 12, xl: 16, phone: 16 },
  overlay: {
    bottomSheet: { radiusTop: 16 },
  },
  themes: {
    'blue-dark': {
      base: '#000000',
      elevated: '#111111',
      brand: '#3689FF',
      primary: '#FFFFFF',
      secondary: '#A3A3A3',
      success: '#22C55E',
      danger: '#EF4444',
    },
    'blue-white': {
      base: '#FFFFFF',
      elevated: '#F5F7FA',
      brand: '#3689FF',
      primary: '#000000',
      secondary: '#4B5563',
      success: '#16A34A',
      danger: '#DC2626',
    },
    'blue-black': {
      base: '#000000',
      elevated: '#0D0D0D',
      brand: '#3689FF',
      primary: '#FFFFFF',
      secondary: '#999999',
      success: '#22C55E',
      danger: '#EF4444',
    },
  },
} as const

export type DesignThemeId = keyof typeof designTokens.themes

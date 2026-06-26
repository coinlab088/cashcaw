export type AppTheme = 'blue-white'

export const APP_THEME_KEY = 'cashcaw-app-theme'

export const brandColors = {
  blue: '#3689FF',
  white: '#FFFFFF',
  black: '#000000',
} as const

export const appThemes: {
  id: AppTheme
  label: string
}[] = [{ id: 'blue-white', label: '蓝白' }]

export function loadAppTheme(): AppTheme {
  return 'blue-white'
}

export function saveAppTheme(_theme: AppTheme) {
  try {
    localStorage.setItem(APP_THEME_KEY, 'blue-white')
  } catch {
    // ignore
  }
}

export function isLightAppTheme(_theme: AppTheme) {
  return true
}

export function isGreenAppTheme(_theme: AppTheme) {
  return true
}

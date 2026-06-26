import type { ReactNode } from 'react'
import { usePrototype } from '../context/PrototypeContext'
import { AppToast } from './feedback/AppToast'
import { BottomTabBar } from './BottomTabBar'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const {
    authScreen,
    accountScreen,
    walletScreen,
    supportScreen,
    recordsScreen,
    chartScreen,
  } = usePrototype()

  const showTabBar =
    !authScreen &&
    !chartScreen &&
    !accountScreen &&
    !walletScreen &&
    !supportScreen &&
    !recordsScreen

  return (
    <div className="relative flex h-full flex-col overflow-hidden">
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
      {showTabBar && <BottomTabBar />}
      <AppToast />
    </div>
  )
}

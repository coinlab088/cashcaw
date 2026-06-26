import type { ReactNode } from 'react'
import { AppFrame } from './AppFrame'

interface ViewportShellProps {
  children: ReactNode
}

export function ViewportShell({ children }: ViewportShellProps) {
  return <AppFrame>{children}</AppFrame>
}

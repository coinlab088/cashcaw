import { usePrototype } from './context/PrototypeContext'
import { KlineDetailPage } from './pages/chart/KlineDetailPage'

export function ChartRouter() {
  const { chartScreen } = usePrototype()

  if (!chartScreen) return null

  return <KlineDetailPage />
}

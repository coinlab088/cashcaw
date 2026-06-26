import { usePrototype } from './context/PrototypeContext'
import { AccountRouter } from './AccountRouter'
import { AuthRouter } from './AuthRouter'
import { ChartRouter } from './ChartRouter'
import { RecordsRouter } from './RecordsRouter'
import { SupportRouter } from './SupportRouter'
import { WalletRouter } from './WalletRouter'
import { AssetsPage } from './pages/AssetsPage'
import { HomePage } from './pages/HomePage'
import { MarketPage } from './pages/MarketPage'
import { TradePage } from './pages/TradePage'

export function AppRouter() {
  const {
    activeTab,
    authScreen,
    accountScreen,
    walletScreen,
    supportScreen,
    recordsScreen,
    chartScreen,
  } = usePrototype()

  const content = (() => {
    if (authScreen) return <AuthRouter />
    if (chartScreen) return <ChartRouter />
    if (recordsScreen) return <RecordsRouter />
    if (walletScreen) return <WalletRouter />
    if (supportScreen) return <SupportRouter />
    if (accountScreen) return <AccountRouter />

    switch (activeTab) {
      case 'trade':
        return <TradePage />
      case 'assets':
        return <AssetsPage />
      case 'market':
        return <MarketPage />
      case 'home':
      default:
        return <HomePage />
    }
  })()

  return <div className="h-full min-h-0">{content}</div>
}

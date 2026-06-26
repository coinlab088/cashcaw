import { usePrototype } from '../context/PrototypeContext'
import { portfolioSummary } from '../data/mock'
import { AppLayout } from '../components/AppLayout'
import { BalanceHero } from '../components/BalanceHero'
import { HomeGuestHero } from '../components/home/HomeGuestHero'
import { HomeMarketBoard } from '../components/home/HomeMarketBoard'
import { HomePromoBanner } from '../components/home/HomePromoBanner'
import { HomeServiceGrid } from '../components/home/HomeServiceGrid'
import { QuickActions } from '../components/QuickActions'
import { marketQuickActions } from '../data/mock'

export function HomePage() {
  const { user } = usePrototype()
  const { isLoggedIn } = user

  return (
    <AppLayout>
      {isLoggedIn ? (
        <>
          <BalanceHero portfolio={portfolioSummary} user={user} />
          <div className="border-b border-border-subtle">
            <QuickActions actions={marketQuickActions} />
          </div>
        </>
      ) : (
        <HomeGuestHero />
      )}

      <HomeServiceGrid />
      <HomePromoBanner />
      <HomeMarketBoard />
    </AppLayout>
  )
}

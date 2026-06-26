import { useMemo, useState } from 'react'
import { usePrototype } from '../context/PrototypeContext'
import type { TradeMode } from '../figma/types'
import {
  marketPairs,
  marketTabs,
  portfolioSummary,
  type MarketTab,
} from '../data/mock'
import { AppLayout } from '../components/AppLayout'
import { BalanceHero } from '../components/BalanceHero'
import { MarketList } from '../components/MarketList'
import { MarketTabs } from '../components/MarketTabs'
import { FavoritesGrid } from '../components/market/FavoritesGrid'
import { MarketListHeader } from '../components/market/MarketListHeader'
import { MarketSearchBar } from '../components/market/MarketSearchBar'

export function MarketPage() {
  const { user, openAuth, favoritePairIds, openTradeSheet } = usePrototype()
  const { isLoggedIn } = user
  const [marketTab, setMarketTab] = useState<MarketTab>('market')
  const [assetTab, setAssetTab] = useState<TradeMode>('spot')
  const [query, setQuery] = useState('')

  const filteredPairs = useMemo(() => {
    const q = query.trim().toLowerCase()
    const base =
      marketTab === 'favorites'
        ? marketPairs.filter((p) => favoritePairIds.includes(p.id))
        : marketPairs

    if (!q) return base
    return base.filter(
      (p) =>
        p.symbol.toLowerCase().includes(q) ||
        p.base.toLowerCase().includes(q) ||
        `${p.base}/${p.quote}`.toLowerCase().includes(q),
    )
  }, [marketTab, favoritePairIds, query])

  return (
    <AppLayout>
      {isLoggedIn && <BalanceHero portfolio={portfolioSummary} user={user} />}

      <MarketSearchBar value={query} onChange={setQuery} />
      <MarketTabs tabs={marketTabs} active={marketTab} onChange={setMarketTab} />

      <div className="flex items-center gap-4 border-b border-border-subtle px-3">
        {(
          [
            { id: 'spot' as const, label: '现货' },
            { id: 'contract' as const, label: '合约' },
          ] as const
        ).map((tab) => {
          const active = assetTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setAssetTab(tab.id)}
              className={`relative py-2 text-caption font-medium ${
                active ? 'font-semibold text-primary' : 'text-secondary'
              }`}
            >
              {tab.label}
              {active && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand" />
              )}
            </button>
          )
        })}
      </div>

      {marketTab === 'favorites' ? (
        <>
          <FavoritesGrid pairs={filteredPairs} />
          <div className="px-3 pb-3">
            <button
              type="button"
              onClick={() => openTradeSheet('add-favorite')}
              className="h-10 w-full rounded-full bg-brand text-body-sm font-semibold text-brand-dark"
            >
              添加自选
            </button>
          </div>
          {!isLoggedIn && (
            <div className="mx-3 mb-3 flex items-center justify-between rounded-lg bg-elevated px-3 py-2.5">
              <span className="text-caption text-secondary">登录后同步自选</span>
              <button
                type="button"
                onClick={openAuth}
                className="rounded-full bg-brand px-3 py-1 text-caption font-medium text-brand-dark"
              >
                登录
              </button>
            </div>
          )}
        </>
      ) : assetTab === 'spot' ? (
        <>
          <MarketListHeader />
          <MarketList pairs={filteredPairs} />
        </>
      ) : (
        <div className="px-3 py-8 text-center text-body-sm text-secondary">
          永续合约行情列表
        </div>
      )}
    </AppLayout>
  )
}

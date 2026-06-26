import { useMemo, useState } from 'react'
import type { MarketPair } from '../../data/mock'
import { formatChangePercent, formatPrice, formatVolume } from '../../data/mock'
import { marketPairs } from '../../data/marketPairs'
import { homeMarketTabs, type HomeMarketTab } from '../../data/home'
import { CoinAvatar } from '../CoinAvatar'
import { usePrototype } from '../../context/PrototypeContext'

export function HomeMarketBoard() {
  const { openTrade, favoritePairIds } = usePrototype()
  const [tab, setTab] = useState<HomeMarketTab>('crypto')

  const pairs = useMemo(() => {
    switch (tab) {
      case 'favorites':
        return marketPairs.filter((p) => favoritePairIds.includes(p.id)).slice(0, 8)
      case 'hot':
        return [...marketPairs].sort((a, b) => b.volume24h - a.volume24h).slice(0, 8)
      case 'gainers':
        return [...marketPairs].sort((a, b) => b.change24h - a.change24h).slice(0, 8)
      case 'new':
        return marketPairs.slice(-8).reverse()
      case 'crypto':
      default:
        return marketPairs.slice(0, 8)
    }
  }, [tab, favoritePairIds])

  return (
    <section className="pb-4">
      <div className="flex gap-4 overflow-x-auto border-b border-border-subtle px-4 scrollbar-none">
        {homeMarketTabs.map((t) => {
          const active = tab === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`shrink-0 pb-2.5 text-body-sm font-medium ${
                active ? 'font-semibold text-primary' : 'text-secondary'
              }`}
            >
              {t.label}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-[1fr_auto_auto] gap-2 px-4 py-2 text-[10px] text-secondary">
        <span>名称/交易量</span>
        <span className="text-right">最新价格</span>
        <span className="w-16 text-right">涨跌</span>
      </div>

      <ul>
        {pairs.map((pair: MarketPair) => {
          const up = pair.change24h >= 0
          return (
            <li key={pair.id} className="border-b border-border-subtle last:border-b-0">
              <button
                type="button"
                onClick={() => openTrade(pair.id)}
                className="grid w-full grid-cols-[1fr_auto_auto] items-center gap-2 px-4 py-3 text-left active:bg-elevated"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <CoinAvatar symbol={pair.base} size={32} />
                  <div className="min-w-0">
                    <p className="text-body-sm font-semibold text-primary">
                      {pair.base}
                      <span className="font-normal text-secondary">/{pair.quote}</span>
                    </p>
                    <p className="tabular-nums text-[10px] text-secondary">
                      {formatVolume(pair.volume24h)}
                    </p>
                  </div>
                </div>
                <p className="tabular-nums text-right text-body-sm font-medium text-primary">
                  {formatPrice(pair.price)}
                </p>
                <span
                  className={`inline-flex w-16 justify-center rounded-md px-1.5 py-1 tabular-nums text-[11px] font-medium ${
                    up ? 'bg-success/15 text-success' : 'bg-danger/15 text-danger'
                  }`}
                >
                  {formatChangePercent(pair.change24h)}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

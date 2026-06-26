import { ChevronDown, LayoutGrid } from 'lucide-react'
import type { OrderBookLevel } from '../../data/trade'
import { formatTradeAmount } from '../../data/trade'
import type { MarketPair } from '../../data/mock'
import { formatPrice } from '../../data/mock'

interface ContractFuturesOrderBookProps {
  pair: MarketPair
  asks: OrderBookLevel[]
  bids: OrderBookLevel[]
}

function DepthBar({ width, tone }: { width: number; tone: 'ask' | 'bid' }) {
  return (
    <span
      className={`absolute inset-y-0 right-0 ${tone === 'ask' ? 'bg-danger/10' : 'bg-success/10'}`}
      style={{ width: `${width}%` }}
    />
  )
}

export function ContractFuturesOrderBook({
  pair,
  asks,
  bids,
}: ContractFuturesOrderBookProps) {
  const displayAsks = asks.slice(0, 5)
  const displayBids = bids.slice(0, 5)
  const maxAmount = Math.max(
    ...displayAsks.map((l) => l.amount),
    ...displayBids.map((l) => l.amount),
    1,
  )

  return (
    <div className="w-[42%] min-w-0 shrink-0">
      <p className="mb-1 text-right text-[9px] leading-tight text-secondary">
        资金费率 / 倒计时
        <br />
        <span className="text-primary">0.0040% / 7:39:27</span>
      </p>

      <div className="mb-0.5 flex justify-between text-[9px] text-secondary">
        <span>价格</span>
        <span>数量({pair.base})</span>
      </div>

      <div className="space-y-px">
        {displayAsks.map((level) => (
          <div
            key={`ask-${level.price}`}
            className="relative flex items-center justify-between py-px"
          >
            <DepthBar width={(level.amount / maxAmount) * 100} tone="ask" />
            <span className="relative z-10 tabular-nums text-[10px] text-danger">
              {formatPrice(level.price)}
            </span>
            <span className="relative z-10 tabular-nums text-[10px] text-secondary">
              {formatTradeAmount(level.amount, pair.base)}
            </span>
          </div>
        ))}
      </div>

      <div className="py-1.5 text-center">
        <p className="tabular-nums text-[15px] font-bold text-primary">
          {formatPrice(pair.price)}
        </p>
        <p className="tabular-nums text-[9px] text-secondary">
          {formatPrice(pair.price * 0.9998)}
        </p>
      </div>

      <div className="space-y-px">
        {displayBids.map((level) => (
          <div
            key={`bid-${level.price}`}
            className="relative flex items-center justify-between py-px"
          >
            <DepthBar width={(level.amount / maxAmount) * 100} tone="bid" />
            <span className="relative z-10 tabular-nums text-[10px] text-success">
              {formatPrice(level.price)}
            </span>
            <span className="relative z-10 tabular-nums text-[10px] text-secondary">
              {formatTradeAmount(level.amount, pair.base)}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-1 flex items-center justify-end gap-1">
        <button
          type="button"
          className="flex items-center gap-0.5 rounded border border-border-subtle px-1.5 py-0.5 text-[9px] text-secondary"
        >
          0.01
          <ChevronDown className="h-2.5 w-2.5" />
        </button>
        <button type="button" aria-label="深度图" className="text-secondary">
          <LayoutGrid className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}

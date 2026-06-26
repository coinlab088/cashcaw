import { ChevronDown, LineChart, MoreHorizontal } from 'lucide-react'
import type { MarketPair } from '../../data/mock'
import { formatChangePercent } from '../../data/mock'

interface ContractPairBarProps {
  pair: MarketPair
  onSelectPair: () => void
  onOpenKline?: () => void
}

export function ContractPairBar({
  pair,
  onSelectPair,
  onOpenKline,
}: ContractPairBarProps) {
  const isPositive = pair.change24h >= 0

  return (
    <div className="flex items-center justify-between px-3 py-2">
      <button
        type="button"
        onClick={onSelectPair}
        className="flex min-w-0 items-center gap-1 active:opacity-70"
      >
        <span className="text-body font-bold text-primary">
          {pair.base}{pair.quote}
        </span>
        <span className="rounded bg-elevated px-1.5 py-0.5 text-[10px] text-secondary">
          永续
        </span>
        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-secondary" strokeWidth={2} />
        <span
          className={`ml-0.5 tabular-nums text-caption font-medium ${
            isPositive ? 'text-success' : 'text-danger'
          }`}
        >
          {formatChangePercent(pair.change24h)}
        </span>
      </button>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="K 线"
          onClick={onOpenKline}
          className="flex h-8 w-8 items-center justify-center text-primary active:opacity-70"
        >
          <LineChart className="h-[18px] w-[18px]" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          aria-label="更多"
          className="flex h-8 w-8 items-center justify-center text-primary active:opacity-70"
        >
          <MoreHorizontal className="h-[18px] w-[18px]" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  )
}

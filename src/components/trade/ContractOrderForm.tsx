import { ArrowLeftRight, ChevronDown, Lock, Plus } from 'lucide-react'
import { useState } from 'react'
import { usePrototype } from '../../context/PrototypeContext'
import { copyTradingCopy } from '../../data/copyTrading'
import type { MarketPair } from '../../data/mock'

const pctMarks = [0, 25, 50, 75, 100] as const

interface ContractOrderFormProps {
  pair: MarketPair
  isLoggedIn: boolean
  onLogin: () => void
}

export function ContractOrderForm({
  pair,
  isLoggedIn,
  onLogin,
}: ContractOrderFormProps) {
  const { copyTrading } = usePrototype()
  const [side, setSide] = useState<'long' | 'short'>('long')
  const [pct, setPct] = useState(0)

  if (copyTrading.authorized) {
    return (
      <div className="min-w-0 flex-1 rounded-lg border border-border-subtle bg-elevated p-3">
        <div className="mb-2 flex items-center gap-2 text-brand">
          <Lock className="h-4 w-4" />
          <span className="text-caption font-medium">{copyTradingCopy.lockedTitle}</span>
        </div>
        <p className="text-[11px] leading-relaxed text-secondary">
          {copyTradingCopy.lockedBody}
        </p>
      </div>
    )
  }

  return (
    <div className="min-w-0 flex-1 space-y-2">
      <div className="flex gap-2">
        <button
          type="button"
          className="flex h-8 flex-1 items-center justify-between rounded-md border border-border-subtle bg-elevated px-2 text-[11px] text-primary"
        >
          逐仓
          <ChevronDown className="h-3 w-3 text-secondary" />
        </button>
        <button
          type="button"
          className="flex h-8 w-14 items-center justify-between rounded-md border border-border-subtle bg-elevated px-2 text-[11px] font-medium text-primary"
        >
          10X
          <ChevronDown className="h-3 w-3 text-secondary" />
        </button>
      </div>

      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => setSide('long')}
          className={`h-9 flex-1 rounded-md text-body-sm font-semibold ${
            side === 'long'
              ? 'bg-brand text-brand-dark'
              : 'bg-elevated text-secondary'
          }`}
        >
          做多
        </button>
        <button
          type="button"
          onClick={() => setSide('short')}
          className={`h-9 flex-1 rounded-md text-body-sm font-semibold ${
            side === 'short'
              ? 'bg-primary text-base'
              : 'bg-elevated text-secondary'
          }`}
        >
          做空
        </button>
      </div>

      <button
        type="button"
        className="flex h-8 w-full items-center justify-between rounded-md border border-border-subtle bg-elevated px-2 text-[11px] text-primary"
      >
        限价
        <ChevronDown className="h-3 w-3 text-secondary" />
      </button>

      <div className="rounded-md border border-border-subtle bg-elevated px-2 py-1.5">
        <div className="flex items-center justify-between text-[10px] text-secondary">
          <span>价格</span>
          <span>USDT</span>
        </div>
        <input
          type="text"
          placeholder=""
          className="w-full bg-transparent text-body-sm tabular-nums text-primary outline-none"
        />
      </div>

      <div className="rounded-md border border-border-subtle bg-elevated px-2 py-1.5">
        <div className="flex items-center justify-between text-[10px] text-secondary">
          <span>数量</span>
          <span className="flex items-center gap-1">
            {pair.base}
            <ArrowLeftRight className="h-3 w-3" />
          </span>
        </div>
        <input
          type="text"
          placeholder=""
          className="w-full bg-transparent text-body-sm tabular-nums text-primary outline-none"
        />
      </div>

      <div className="pt-1">
        <input
          type="range"
          min={0}
          max={100}
          step={25}
          value={pct}
          onChange={(e) => setPct(Number(e.target.value))}
          className="h-1 w-full accent-brand"
        />
        <div className="mt-1 flex justify-between text-[9px] text-secondary">
          {pctMarks.map((m) => (
            <button key={m} type="button" onClick={() => setPct(m)}>
              {m}%
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1 text-[10px] text-secondary">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1">
            可用 <strong className="font-medium text-primary">0</strong> USDT
          </span>
          <button type="button" aria-label="充值" className="text-brand">
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
        <button type="button" className="flex w-full items-center justify-between">
          <span>
            体验金 <strong className="font-medium text-primary">--</strong> USDT
          </span>
          <ChevronDown className="h-3 w-3 -rotate-90" />
        </button>
      </div>

      <button
        type="button"
        onClick={!isLoggedIn ? onLogin : undefined}
        className={`h-11 w-full rounded-md text-body-sm font-semibold ${
          side === 'long'
            ? 'bg-brand text-brand-dark'
            : 'bg-primary text-base'
        }`}
      >
        {isLoggedIn ? (side === 'long' ? '开多' : '开空') : '登录'}
      </button>
    </div>
  )
}

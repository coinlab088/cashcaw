import { Lock } from 'lucide-react'
import { useState } from 'react'
import { usePrototype } from '../../context/PrototypeContext'
import { copyTradingCopy } from '../../data/copyTrading'
import type { MarketPair } from '../../data/mock'

interface ContractTradePanelProps {
  pair: MarketPair
  isLoggedIn: boolean
  onLogin: () => void
}

export function ContractTradePanel({
  pair,
  isLoggedIn,
  onLogin,
}: ContractTradePanelProps) {
  const { copyTrading } = usePrototype()
  const [side, setSide] = useState<'long' | 'short'>('long')
  const [marginMode, setMarginMode] = useState<'cross' | 'isolated'>('cross')
  const [leverage, setLeverage] = useState(10)

  if (copyTrading.authorized) {
    return (
      <div className="mx-3 mb-4 rounded-lg border border-warning/30 bg-warning/10 p-4">
        <div className="mb-2 flex items-center gap-2 text-warning">
          <Lock className="h-4 w-4" />
          <span className="text-body-sm font-medium">{copyTradingCopy.lockedTitle}</span>
        </div>
        <p className="text-caption leading-relaxed text-secondary">
          {copyTradingCopy.lockedBody}
        </p>
        <p className="mt-2 text-caption text-secondary">
          {copyTradingCopy.historyDelayHint}
        </p>
      </div>
    )
  }

  if (!isLoggedIn) {
    return (
      <div className="mx-3 mb-4 rounded-lg border border-border-subtle bg-elevated p-6 text-center">
        <p className="mb-3 text-body-sm text-secondary">登录后进行合约交易</p>
        <button
          type="button"
          onClick={onLogin}
          className="h-10 w-full rounded-md bg-brand text-body-sm font-semibold text-brand-dark"
        >
          登录 / 注册
        </button>
      </div>
    )
  }

  return (
    <div className="mx-3 mb-4 space-y-3 rounded-lg border border-border-subtle bg-elevated p-3">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setSide('long')}
          className={`h-9 flex-1 rounded-md text-body-sm font-medium ${
            side === 'long'
              ? 'bg-success/20 text-success'
              : 'bg-sunken text-secondary'
          }`}
        >
          做多
        </button>
        <button
          type="button"
          onClick={() => setSide('short')}
          className={`h-9 flex-1 rounded-md text-body-sm font-medium ${
            side === 'short'
              ? 'bg-danger/20 text-danger'
              : 'bg-sunken text-secondary'
          }`}
        >
          做空
        </button>
      </div>

      <div className="flex gap-2">
        {(['cross', 'isolated'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setMarginMode(mode)}
            className={`h-8 flex-1 rounded-md text-caption ${
              marginMode === mode
                ? 'border border-brand text-brand'
                : 'border border-border-subtle text-secondary'
            }`}
          >
            {mode === 'cross' ? '全仓' : '逐仓'}
          </button>
        ))}
      </div>

      <div>
        <label className="mb-1 block text-caption text-secondary">杠杆 {leverage}x</label>
        <input
          type="range"
          min={1}
          max={100}
          value={leverage}
          onChange={(e) => setLeverage(Number(e.target.value))}
          className="w-full accent-brand"
        />
      </div>

      <div className="grid grid-cols-2 gap-2 text-caption text-secondary">
        <span>交易对</span>
        <span className="text-right text-primary">{pair.symbol}</span>
        <span>标记价格</span>
        <span className="text-right tabular-nums text-primary">{pair.price.toLocaleString()}</span>
        <span>可用保证金</span>
        <span className="text-right tabular-nums text-primary">1,240.00 USDT</span>
      </div>

      <button
        type="button"
        className={`h-11 w-full rounded-md text-body-sm font-semibold ${
          side === 'long'
            ? 'bg-success text-white'
            : 'bg-danger text-white'
        }`}
      >
        {side === 'long' ? '开多' : '开空'} · 市价
      </button>
    </div>
  )
}

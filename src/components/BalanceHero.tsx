import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import type { PortfolioSummary, UserProfile } from '../data/mock'
import { formatChangePercent, formatUsd, getKycLabel } from '../data/mock'
import { usePrototype } from '../context/PrototypeContext'

interface BalanceHeroProps {
  portfolio: PortfolioSummary
  user: UserProfile
}

export function BalanceHero({ portfolio, user }: BalanceHeroProps) {
  const { navigateAccount } = usePrototype()
  const [visible, setVisible] = useState(true)
  const isPositive = portfolio.pnl24hPercent >= 0

  return (
    <section className="px-4 pt-4 pb-3">
      <div className="cc-card-accent px-4 py-4">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-caption font-medium text-secondary">总资产 (USD)</span>
          <button
            type="button"
            aria-label={visible ? '隐藏余额' : '显示余额'}
            onClick={() => setVisible((v) => !v)}
            className="flex h-7 w-7 items-center justify-center rounded-full text-secondary active:bg-brand-muted"
          >
            {visible ? (
              <Eye className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <EyeOff className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>

        <p className="tabular-nums text-[28px] font-bold leading-tight tracking-tight text-primary">
          {visible ? `$${formatUsd(portfolio.totalUsd)}` : '••••••'}
        </p>

        <p
          className={`mt-1 tabular-nums text-body-sm ${
            isPositive ? 'text-success' : 'text-danger'
          }`}
        >
          {visible ? (
            <>
              {isPositive ? '+' : '−'}${formatUsd(Math.abs(portfolio.pnl24hUsd))}{' '}
              ({formatChangePercent(portfolio.pnl24hPercent)}) · 24h
            </>
          ) : (
            '••••'
          )}
        </p>

        {user.isLoggedIn && user.kycStatus !== 'verified' && (
          <button
            type="button"
            className="mt-3 inline-flex items-center rounded-md bg-brand px-3 py-1.5 text-caption font-medium text-brand-dark active:bg-brand-hover"
            onClick={() => navigateAccount({ screen: 'kyc' })}
          >
            身份认证 · {getKycLabel(user.kycStatus)}
          </button>
        )}
      </div>
    </section>
  )
}

export function HomePromoBanner() {
  return (
    <div className="mx-4 mb-3 overflow-hidden rounded-xl border border-brand/20 bg-gradient-to-r from-brand/15 via-base to-brand/5">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <p className="text-body-sm font-semibold text-primary">信号带单</p>
          <p className="mt-0.5 text-caption text-secondary">
            授权信号方 · 合约自动跟单
          </p>
        </div>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-brand-dark">
          带单
        </div>
      </div>
    </div>
  )
}

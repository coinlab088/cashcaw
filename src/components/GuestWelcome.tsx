import { CashCawLogo } from './CashCawLogo'
import { usePrototype } from '../context/PrototypeContext'

export function GuestWelcome() {
  const { openAuth } = usePrototype()

  return (
    <section className="text-center">
      <div className="bg-gradient-to-b from-brand/20 to-transparent px-6 pb-6 pt-8">
        <CashCawLogo size={80} className="mx-auto shadow-lg" />

        <h1 className="mt-6 text-h1 font-bold tracking-tight text-primary">
          Cash <span className="text-brand">Caw</span>
        </h1>
        <p className="mx-auto mt-2 max-w-[280px] text-body-sm leading-relaxed text-secondary">
          蓝白黑极简交易体验 · 现货 · 合约 · 带单
        </p>
      </div>

      <div className="px-6 pb-4">
        <button
          type="button"
          onClick={openAuth}
          className="h-12 w-full rounded-lg bg-brand text-body font-semibold text-brand-dark shadow-sm active:bg-brand-hover"
        >
          注册 / 登录
        </button>
      </div>
    </section>
  )
}

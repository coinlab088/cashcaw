import { usePrototype } from '../../context/PrototypeContext'

function GiftIllustration() {
  return (
    <svg width="120" height="88" viewBox="0 0 120 88" fill="none" aria-hidden>
      <ellipse cx="28" cy="72" rx="10" ry="4" fill="#3689FF" opacity="0.25" />
      <ellipse cx="92" cy="68" rx="8" ry="3" fill="#3689FF" opacity="0.2" />
      <rect x="34" y="28" width="52" height="40" rx="4" stroke="#000" strokeWidth="2" fill="#fff" />
      <rect x="34" y="28" width="52" height="12" fill="#3689FF" opacity="0.15" />
      <path d="M60 28V68" stroke="#3689FF" strokeWidth="2" />
      <path d="M34 40h52" stroke="#000" strokeWidth="2" />
      <path d="M48 28c0-8 4-12 12-12s12 4 12 12" stroke="#3689FF" strokeWidth="2.5" fill="none" />
      <circle cx="22" cy="52" r="5" stroke="#3689FF" strokeWidth="1.5" fill="#fff" />
      <circle cx="98" cy="48" r="4" stroke="#000" strokeWidth="1.5" fill="#fff" />
    </svg>
  )
}

export function HomeGuestHero() {
  const { openAuth, openRegister } = usePrototype()

  return (
    <section className="px-4 pb-2 pt-2">
      <div className="flex items-center gap-4">
        <GiftIllustration />
        <div className="min-w-0 flex-1">
          <h1 className="text-h2 font-bold text-primary">加入 Cash cow</h1>
          <p className="mt-1 text-body-sm text-secondary">解锁丰厚新人礼</p>
        </div>
      </div>

      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={openAuth}
          className="h-11 flex-1 rounded-full border border-primary bg-base text-body-sm font-semibold text-primary active:bg-elevated"
        >
          登录
        </button>
        <button
          type="button"
          onClick={openRegister}
          className="h-11 flex-1 rounded-full bg-primary text-body-sm font-semibold text-base active:opacity-90"
        >
          注册
        </button>
      </div>
    </section>
  )
}

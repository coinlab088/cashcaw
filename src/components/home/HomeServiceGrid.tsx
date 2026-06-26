import {
  CircleDollarSign,
  Send,
  Target,
  Wallet,
} from 'lucide-react'
import { homeServices } from '../../data/home'

const iconMap = {
  earn: Target,
  invite: Send,
  pay: Wallet,
  c2c: CircleDollarSign,
} as const

export function HomeServiceGrid() {
  return (
    <nav
      aria-label="首页服务"
      className="grid grid-cols-4 gap-1 px-3 py-3"
    >
      {homeServices.map((item) => {
        const Icon = iconMap[item.id]
        return (
          <button
            key={item.id}
            type="button"
            className="flex flex-col items-center gap-2 py-1 active:opacity-70"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-base text-primary shadow-sm">
              <Icon className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <span className="text-center text-[10px] leading-tight text-secondary">
              {item.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}

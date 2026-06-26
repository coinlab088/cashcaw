import {
  ArrowDownToLine,
  ArrowUpFromLine,
  CircleHelp,
  Headphones,
} from 'lucide-react'
import type { QuickAction } from '../data/mock'
import { usePrototype } from '../context/PrototypeContext'

const iconMap = {
  deposit: ArrowDownToLine,
  withdraw: ArrowUpFromLine,
  help: CircleHelp,
  support: Headphones,
} as const

interface QuickActionsProps {
  actions: QuickAction[]
}

export function QuickActions({ actions }: QuickActionsProps) {
  const { openWallet, openHelpCenter, openSupportCenter } = usePrototype()

  return (
    <nav
      aria-label="快捷操作"
      className="grid grid-cols-4 gap-1 px-4 pb-4 pt-2"
    >
      {actions.map((action) => {
        const Icon = iconMap[action.id]

        return (
          <button
            key={action.id}
            type="button"
            onClick={() => {
              if (action.id === 'deposit') openWallet('deposit')
              if (action.id === 'withdraw') openWallet('withdraw')
              if (action.id === 'help') openHelpCenter()
              if (action.id === 'support') openSupportCenter()
            }}
            className="flex flex-col items-center gap-2 py-1 active:opacity-70"
          >
            <span className="cc-icon-btn">
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <span className="text-center text-[10px] font-medium leading-tight text-secondary">
              {action.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}

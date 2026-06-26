import { useState } from 'react'
import { Headphones, Mail } from 'lucide-react'
import { CashCawLogo } from './CashCawLogo'
import { usePrototype } from '../context/PrototypeContext'

type AppMode = 'exchange' | 'web3'

export function Header() {
  const { openSupportCenter } = usePrototype()
  const [mode, setMode] = useState<AppMode>('exchange')

  return (
    <header className="sticky top-0 z-20 bg-base">
      <div className="flex h-12 items-center justify-between gap-2 px-4">
        <CashCawLogo size={36} />

        <div className="flex rounded-full border border-border bg-elevated p-0.5 text-caption">
          <button
            type="button"
            onClick={() => setMode('exchange')}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              mode === 'exchange'
                ? 'border border-brand bg-base text-brand shadow-sm'
                : 'text-secondary'
            }`}
          >
            交易所
          </button>
          <button
            type="button"
            onClick={() => setMode('web3')}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              mode === 'web3'
                ? 'border border-brand bg-base text-brand shadow-sm'
                : 'text-secondary'
            }`}
          >
            WEB3
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="客服"
            onClick={openSupportCenter}
            className="flex h-9 w-9 items-center justify-center text-primary active:opacity-70"
          >
            <Headphones className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="消息"
            className="relative flex h-9 w-9 items-center justify-center text-primary active:opacity-70"
          >
            <Mail className="h-5 w-5" strokeWidth={1.5} />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-danger" />
          </button>
        </div>
      </div>
    </header>
  )
}

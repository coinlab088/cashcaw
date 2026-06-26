import { useState } from 'react'
import { ListChecks } from 'lucide-react'

type PositionTab = 'positions' | 'orders' | 'twap'

const tabs: { id: PositionTab; label: string; count: number }[] = [
  { id: 'positions', label: '持仓', count: 0 },
  { id: 'orders', label: '当前委托', count: 0 },
  { id: 'twap', label: '分时委托', count: 0 },
]

function EmptyBoxIllustration() {
  return (
    <svg width="80" height="64" viewBox="0 0 80 64" fill="none" aria-hidden className="mx-auto opacity-40">
      <path
        d="M12 24 L40 12 L68 24 V52 H12 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        className="text-secondary"
      />
      <path d="M12 24 H68" stroke="currentColor" strokeWidth="1.5" className="text-secondary" />
      <path d="M40 12 V52" stroke="currentColor" strokeWidth="1.5" className="text-secondary" />
    </svg>
  )
}

export function ContractPositionsPanel() {
  const [tab, setTab] = useState<PositionTab>('positions')
  const [hideOthers, setHideOthers] = useState(false)

  return (
    <section className="mt-2 border-t border-border-subtle">
      <div className="flex items-center justify-between px-3 pt-2">
        <div className="flex gap-4 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`shrink-0 pb-2 text-caption font-medium ${
                tab === t.id ? 'text-primary' : 'text-secondary'
              }`}
            >
              {t.label}({t.count})
            </button>
          ))}
        </div>
        <button type="button" aria-label="列表" className="text-secondary">
          <ListChecks className="h-4 w-4" />
        </button>
      </div>

      <label className="flex items-center gap-1.5 px-3 pb-2 text-[10px] text-secondary">
        <input
          type="checkbox"
          checked={hideOthers}
          onChange={(e) => setHideOthers(e.target.checked)}
          className="h-3 w-3 accent-brand"
        />
        隐藏其他合约
      </label>

      <div className="flex flex-col items-center justify-center py-10 text-secondary">
        <EmptyBoxIllustration />
      </div>
    </section>
  )
}

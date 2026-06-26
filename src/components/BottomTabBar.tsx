import { Home, LineChart, PiggyBank, Wallet } from 'lucide-react'
import { CashCawLogo } from './CashCawLogo'
import { usePrototype } from '../context/PrototypeContext'
import type { BottomTabId } from '../data/mock'

const sideTabs: {
  id: Exclude<BottomTabId, 'trade'>
  label: string
  icon: typeof Home
}[] = [
  { id: 'home', label: '首页', icon: Home },
  { id: 'market', label: '行情', icon: LineChart },
  { id: 'finance', label: '理财', icon: PiggyBank },
  { id: 'assets', label: '资产', icon: Wallet },
]

export function BottomTabBar() {
  const { activeTab, setActiveTab, showToast } = usePrototype()

  return (
    <nav
      className="z-20 shrink-0 border-t border-border-subtle bg-base pb-safe"
      aria-label="主导航"
    >
      <div className="relative flex h-[60px] items-end px-2 pb-1">
        {sideTabs.slice(0, 2).map((tab) => (
          <TabButton
            key={tab.id}
            tab={tab}
            active={activeTab === tab.id}
            onSelect={() => setActiveTab(tab.id)}
          />
        ))}

        <div className="flex flex-1 justify-center">
          <button
            type="button"
            aria-label="交易"
            aria-current={activeTab === 'trade' ? 'page' : undefined}
            onClick={() => setActiveTab('trade')}
            className="-mt-5 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-brand shadow-lg shadow-brand/30 ring-4 ring-base active:scale-95"
          >
            <CashCawLogo size={36} />
          </button>
        </div>

        {sideTabs.slice(2).map((tab) => (
          <TabButton
            key={tab.id}
            tab={tab}
            active={activeTab === tab.id}
            onSelect={() => {
              if (tab.id === 'finance') {
                showToast('理财模块演示中', 'info')
                return
              }
              setActiveTab(tab.id)
            }}
          />
        ))}
      </div>
    </nav>
  )
}

function TabButton({
  tab,
  active,
  onSelect,
}: {
  tab: (typeof sideTabs)[number]
  active: boolean
  onSelect: () => void
}) {
  const Icon = tab.icon
  return (
    <button
      type="button"
      aria-current={active ? 'page' : undefined}
      onClick={onSelect}
      className={`flex flex-1 flex-col items-center justify-center gap-0.5 py-1 active:opacity-70 ${
        active ? 'text-brand' : 'text-primary-muted'
      }`}
    >
      <Icon className="h-5 w-5" strokeWidth={active ? 2.25 : 1.5} />
      <span className={`text-[10px] ${active ? 'font-semibold' : ''}`}>{tab.label}</span>
    </button>
  )
}

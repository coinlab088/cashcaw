import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { AppShell } from './components/AppShell'
import { AppFrame } from './components/platform/AppFrame'
import { ComplianceRestrictionSheet } from './components/sheets/ComplianceRestrictionSheet'
import { SettingsSheets } from './components/sheets/SettingsSheets'
import { OrderConfirmSheet, PairPickerSheet } from './components/trade/TradeSheets'
import { AppRouter } from './AppRouter'
import { PrototypeProvider } from './context/PrototypeContext'
import { getDemoScenario } from './data/demo'

interface DemoAppProps {
  scenarioId: string
}

export function DemoApp({ scenarioId }: DemoAppProps) {
  const scenario = getDemoScenario(scenarioId)

  useEffect(() => {
    if (scenario) {
      document.title = `${scenario.title} — Cash Caw 演示`
    }
    const html = document.documentElement
    const { body } = document
    html.style.margin = '0'
    body.style.margin = '0'
    body.style.background = '#06080c'

    return () => {
      html.style.margin = ''
      body.style.margin = ''
      body.style.background = ''
    }
  }, [scenario])

  if (!scenario) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#06080c] text-primary">
        <p>演示场景不存在</p>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#06080c] px-4 py-6">
      <div className="mb-4 flex w-full max-w-[390px] items-center justify-between">
        <a
          href={`${import.meta.env.BASE_URL}demo`}
          className="inline-flex items-center gap-1.5 text-caption text-secondary hover:text-brand"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          返回演示目录
        </a>
        <span className="text-caption text-secondary">{scenario.title}</span>
      </div>

      <div className="rounded-[2rem] border border-border-subtle bg-black p-2 shadow-2xl shadow-black/50">
        <PrototypeProvider preset={scenario.preset}>
          <AppFrame>
            <AppShell>
              <AppRouter />
              <SettingsSheets />
              <PairPickerSheet />
              <OrderConfirmSheet />
              <ComplianceRestrictionSheet />
            </AppShell>
          </AppFrame>
        </PrototypeProvider>
      </div>

      <p className="mt-4 max-w-[390px] text-center text-caption text-secondary">
        {scenario.subtitle}
      </p>
      <p className="mt-1 font-mono text-[10px] text-secondary/60">{scenario.frame}</p>
    </div>
  )
}

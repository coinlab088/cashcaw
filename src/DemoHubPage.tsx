import { useEffect } from 'react'
import { ExternalLink, Smartphone } from 'lucide-react'
import { CashCawLogo } from './components/CashCawLogo'
import {
  demoCategories,
  demoProductCopy,
  demoScenarios,
  type DemoCategory,
} from './data/demo'
import { demoAppUrl } from './demo/routes'

const categoryAccent: Record<DemoCategory, string> = {
  core: 'border-brand/40 bg-brand/10 text-brand',
  contract: 'border-info/30 bg-info/10 text-info',
  'copy-trading': 'border-warning/40 bg-warning/10 text-warning',
  account: 'border-success/30 bg-success/20 text-success',
}

export function DemoHubPage() {
  useEffect(() => {
    document.title = `${demoProductCopy.name} — 产品演示稿`
    document.documentElement.style.background = '#000000'
    document.body.style.background = '#000000'
    return () => {
      document.documentElement.style.background = ''
      document.body.style.background = ''
    }
  }, [])

  return (
    <div className="min-h-screen bg-black text-primary">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <header className="mb-12 text-center">
          <div className="mb-5 flex justify-center">
            <CashCawLogo size={72} />
          </div>
          <p className="text-caption font-medium uppercase tracking-[0.2em] text-brand">
            Product Demo · v0.1
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {demoProductCopy.name}
          </h1>
          <p className="mt-2 text-lg text-brand">{demoProductCopy.tagline}</p>
          <p className="mx-auto mt-4 max-w-2xl text-body-sm leading-relaxed text-secondary">
            {demoProductCopy.pitch}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={import.meta.env.BASE_URL}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-body-sm text-secondary hover:border-brand/40 hover:text-primary"
            >
              <Smartphone className="h-4 w-4" />
              交互原型（含调试）
            </a>
            <a
              href={`${import.meta.env.BASE_URL}figma`}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-body-sm text-secondary hover:border-brand/40 hover:text-primary"
            >
              <ExternalLink className="h-4 w-4" />
              Figma 导出目录
            </a>
          </div>
        </header>

        <section className="mb-12 grid gap-4 sm:grid-cols-3">
          {demoProductCopy.features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-border-subtle bg-elevated/80 p-5 backdrop-blur-sm"
            >
              <h2 className="text-body font-semibold text-primary">{f.title}</h2>
              <p className="mt-2 text-caption leading-relaxed text-secondary">
                {f.desc}
              </p>
            </div>
          ))}
        </section>

        {demoCategories.map((cat) => {
          const items = demoScenarios.filter((s) => s.category === cat.id)
          if (items.length === 0) return null

          return (
            <section key={cat.id} className="mb-10">
              <h2 className="mb-4 text-h3 font-semibold">{cat.label}</h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((scenario) => (
                  <a
                    key={scenario.id}
                    href={demoAppUrl(scenario.id)}
                    className="group rounded-xl border border-border-subtle bg-elevated/60 p-4 transition hover:border-brand/50 hover:bg-elevated"
                  >
                    <div className="mb-3 flex items-start justify-between gap-2">
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${categoryAccent[scenario.category]}`}
                      >
                        {cat.label}
                      </span>
                      <span className="text-[10px] text-secondary opacity-0 transition group-hover:opacity-100">
                        390×812
                      </span>
                    </div>
                    <h3 className="text-body font-medium text-primary">
                      {scenario.title}
                    </h3>
                    <p className="mt-1 text-caption leading-relaxed text-secondary">
                      {scenario.subtitle}
                    </p>
                    <p className="mt-3 font-mono text-[10px] text-secondary/70">
                      {scenario.frame}
                    </p>
                  </a>
                ))}
              </div>
            </section>
          )
        })}

        <footer className="border-t border-border-subtle pt-8 text-center text-caption text-secondary">
          <p>UI 参考 HKX-APP · 产品范围见 docs/cc-scope.md</p>
          <p className="mt-1">点击卡片进入全屏单页演示，适合投屏与 html.to.design 导入</p>
        </footer>
      </div>
    </div>
  )
}

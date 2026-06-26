import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { DemoApp } from './DemoApp'
import { DemoHubPage } from './DemoHubPage'
import { FigmaExportApp } from './FigmaExportApp'
import { FigmaIndexPage } from './FigmaIndexPage'
import { DesignSystemDemoPage } from './pages/figma/DesignSystemDemoPage'
import { DesignSystemDocPage } from './pages/figma/DesignSystemDocPage'
import { resolveDemoRoute } from './demo/routes'
import { resolveFigmaRoute, stripBasePath } from './figma/routes'
import './index.css'

const pathname = stripBasePath(window.location.pathname)
const demoRoute = resolveDemoRoute(pathname)
const figmaRoute = resolveFigmaRoute(pathname)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {demoRoute?.type === 'hub' ? (
      <DemoHubPage />
    ) : demoRoute?.type === 'app' ? (
      <DemoApp scenarioId={demoRoute.scenarioId} />
    ) : figmaRoute?.type === 'screen' ? (
      <FigmaExportApp
        preset={figmaRoute.screen.preset}
        title={figmaRoute.screen.label}
      />
    ) : figmaRoute?.type === 'index' ? (
      <FigmaIndexPage />
    ) : figmaRoute?.type === 'design-system' ? (
      <DesignSystemDemoPage />
    ) : figmaRoute?.type === 'design-system-doc' ? (
      <DesignSystemDocPage slug={figmaRoute.slug} />
    ) : (
      <App />
    )}
  </StrictMode>,
)

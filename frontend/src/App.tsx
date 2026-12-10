import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { ArrowLeft, Search } from 'lucide-react'
import { AppLayout } from '@/components/layout/AppLayout'

const Agents = lazy(() => import('./pages/Agents'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const AgentWorkspace = lazy(() => import('./pages/AgentWorkspace'))
const Settings = lazy(() => import('./pages/Settings'))

function NotFound() {
  return (
    <AppLayout>
      <div className="mx-auto flex min-h-[65vh] max-w-lg flex-col items-center justify-center text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/60">
          <Search size={22} />
        </span>
        <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-sky-300">Page not found</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">This page is off the map.</h1>
        <p className="mt-3 text-sm leading-6 text-white/45">The address may be outdated, or the page may have moved.</p>
        <Link to="/" className="mt-6 inline-flex h-10 items-center rounded-xl bg-white px-4 text-sm font-medium text-black hover:bg-slate-200">
          <ArrowLeft size={15} className="mr-2" /> Back to dashboard
        </Link>
      </div>
    </AppLayout>
  )
}

function App() {
  return (
    <Router>
      <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-[#08090c] text-sm text-white/50" role="status">Loading workspace…</div>}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/agents/:id" element={<AgentWorkspace />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  )
}

export default App


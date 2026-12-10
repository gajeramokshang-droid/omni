import { NavLink } from 'react-router-dom'
import { Bot, LayoutDashboard, Settings2, Sparkles } from 'lucide-react'
import { agents } from '@/lib/agents'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
    isActive
      ? 'bg-white/[0.09] text-white'
      : 'text-white/55 hover:bg-white/[0.05] hover:text-white'
  }`

export function Sidebar() {
  return (
    <>
      <aside className="hidden h-screen w-[264px] shrink-0 flex-col border-r border-white/[0.08] bg-[#08090c] px-4 py-5 md:flex">
        <NavLink to="/" className="mb-9 flex items-center gap-3 px-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-black">
            <Sparkles size={18} />
          </span>
          <span>
            <span className="block text-sm font-semibold tracking-wide text-white">OMNIMIND</span>
            <span className="block text-[11px] text-white/40">AI workspace</span>
          </span>
        </NavLink>

        <div className="space-y-1">
          <NavLink to="/" end className={linkClass}>
            <LayoutDashboard size={17} />
            Dashboard
          </NavLink>
          <NavLink to="/agents" className={linkClass}>
            <Bot size={17} />
            All agents
          </NavLink>
        </div>

        <div className="mb-2 mt-8 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
          Your agents
        </div>
        <nav aria-label="Agent navigation" className="space-y-1">
          {agents.map((agent) => {
            const Icon = agent.icon
            return (
              <NavLink key={agent.id} to={`/agents/${agent.id}`} className={linkClass}>
                <Icon size={16} />
                {agent.shortName}
              </NavLink>
            )
          })}
        </nav>

        <div className="mt-auto border-t border-white/[0.08] pt-4">
          <NavLink to="/settings" className={linkClass}>
            <Settings2 size={17} />
            Settings
          </NavLink>
          <div className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
            <p className="text-xs font-medium text-white/75">Make it yours</p>
            <p className="mt-1 text-[11px] leading-5 text-white/40">Add a provider key in settings to start chatting.</p>
          </div>
        </div>
      </aside>

      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-white/[0.08] bg-[#08090c]/95 px-4 backdrop-blur md:hidden">
        <NavLink to="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-black">
            <Sparkles size={16} />
          </span>
          <span className="text-sm font-semibold tracking-wide">OMNIMIND</span>
        </NavLink>
        <NavLink to="/settings" aria-label="Settings" className="rounded-lg p-2 text-white/60 hover:bg-white/10">
          <Settings2 size={18} />
        </NavLink>
      </header>

      <nav aria-label="Main navigation" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-white/[0.08] bg-[#08090c]/95 px-3 py-2 backdrop-blur md:hidden">
        <NavLink to="/" end className={({ isActive }) => `flex flex-col items-center gap-1 py-1 text-[10px] ${isActive ? 'text-white' : 'text-white/45'}`}>
          <LayoutDashboard size={18} />
          Home
        </NavLink>
        <NavLink to="/agents" className={({ isActive }) => `flex flex-col items-center gap-1 py-1 text-[10px] ${isActive ? 'text-white' : 'text-white/45'}`}>
          <Bot size={18} />
          Agents
        </NavLink>
        <NavLink to="/agents/rag" className={({ isActive }) => `flex flex-col items-center gap-1 py-1 text-[10px] ${isActive ? 'text-white' : 'text-white/45'}`}>
          <Sparkles size={18} />
          New chat
        </NavLink>
      </nav>
    </>
  )
}

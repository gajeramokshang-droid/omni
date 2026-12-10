import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search, Sparkles } from 'lucide-react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Input } from '@/components/ui/input'
import { agents } from '@/lib/agents'

export default function Agents() {
  const [query, setQuery] = useState('')
  const filteredAgents = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return agents
    return agents.filter((agent) =>
      `${agent.name} ${agent.description} ${agent.badge}`.toLowerCase().includes(term),
    )
  }, [query])

  return (
    <AppLayout>
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="mb-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-sky-300">
            <Sparkles size={14} /> Specialist tools
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Agent library</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50 sm:text-base">
            Start with the assistant that best fits your task. You can switch agents whenever you need a different perspective.
          </p>
        </div>

        <label className="relative mb-6 block max-w-lg">
          <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search agents..."
            aria-label="Search agents"
            className="h-11 rounded-xl border-white/10 bg-white/[0.03] pl-10 text-sm text-white placeholder:text-white/35 focus-visible:ring-sky-300/40"
          />
        </label>

        {filteredAgents.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredAgents.map((agent) => {
              const Icon = agent.icon
              return (
                <Link
                  key={agent.id}
                  to={`/agents/${agent.id}`}
                  className="group flex min-h-56 flex-col rounded-2xl border border-white/[0.08] bg-[#0b0d11] p-5 transition hover:border-white/20 hover:bg-[#10141a]"
                >
                  <div className="flex items-start justify-between">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl border ${agent.accent}`}>
                      <Icon size={20} />
                    </span>
                    <span className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/40">
                      {agent.badge}
                    </span>
                  </div>
                  <h2 className="mt-6 text-lg font-medium text-white">{agent.name}</h2>
                  <p className="mt-2 flex-1 text-sm leading-6 text-white/45">{agent.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/70 transition group-hover:text-white">
                    Open workspace <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              )
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 px-6 py-14 text-center">
            <Search size={22} className="mx-auto text-white/35" />
            <h2 className="mt-4 font-medium text-white">No agents match that search</h2>
            <p className="mt-2 text-sm text-white/45">Try a different name or clear the search field.</p>
            <button type="button" onClick={() => setQuery('')} className="mt-4 text-sm text-sky-300 hover:text-sky-200">Clear search</button>
          </div>
        )}
      </div>
    </AppLayout>
  )
}

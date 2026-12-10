import { Link } from 'react-router-dom'
import { ArrowRight, Bot, ChevronRight, CircleHelp, Sparkles } from 'lucide-react'
import { AppLayout } from '@/components/layout/AppLayout'
import { agents } from '@/lib/agents'

export default function Dashboard() {
  return (
    <AppLayout>
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-sky-300">Your workspace</p>
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Make room for good ideas.</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55 sm:text-base">
              A focused space to think, build, write, and work with your documents.
            </p>
          </div>
          <Link to="/agents" className="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-sm font-medium text-black transition hover:bg-slate-200">
            Explore agents <ArrowRight size={16} />
          </Link>
        </div>

        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#10141b] p-6 sm:p-9">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div className="max-w-2xl">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/[0.07] px-3 py-1.5 text-xs text-sky-200">
                <Sparkles size={14} /> One workspace, specialist agents
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">What would you like to work on?</h2>
              <p className="mt-3 text-sm leading-6 text-white/55">
                Choose an assistant to start a conversation. Add a provider key in Settings to enable AI responses.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/agents/research" className="inline-flex h-10 items-center gap-2 rounded-xl bg-sky-300 px-4 text-sm font-semibold text-slate-950 transition hover:bg-sky-200">
                  Start exploring <ArrowRight size={15} />
                </Link>
                <Link to="/settings" className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 px-4 text-sm font-medium text-white/75 transition hover:bg-white/[0.06]">
                  Configure providers <ChevronRight size={15} />
                </Link>
              </div>
            </div>
            <div className="hidden h-36 w-36 items-center justify-center rounded-[2rem] border border-white/10 bg-white/[0.03] md:flex">
              <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-sky-300/10 text-sky-200">
                <Bot size={38} strokeWidth={1.4} />
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Pick an agent</h2>
              <p className="mt-1 text-sm text-white/45">Each one is shaped around a different kind of work.</p>
            </div>
            <Link to="/agents" className="hidden items-center gap-1 text-sm text-white/55 transition hover:text-white sm:inline-flex">
              Browse all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {agents.map((agent) => {
              const Icon = agent.icon
              return (
                <Link
                  key={agent.id}
                  to={`/agents/${agent.id}`}
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.045]"
                >
                  <div className={`mb-5 flex h-10 w-10 items-center justify-center rounded-xl border ${agent.accent}`}>
                    <Icon size={18} />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-medium text-white">{agent.name}</h3>
                    <ArrowRight size={15} className="text-white/25 transition group-hover:translate-x-1 group-hover:text-white/70" />
                  </div>
                  <p className="mt-2 text-sm leading-5 text-white/45">{agent.description}</p>
                </Link>
              )
            })}
          </div>
        </section>

        <aside className="mt-8 flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 text-sm text-white/45">
          <CircleHelp size={17} className="mt-0.5 shrink-0 text-white/35" />
          <p>AI replies require a valid Groq or NVIDIA API key in your backend environment, or an NVIDIA key saved in Settings.</p>
        </aside>
      </div>
    </AppLayout>
  )
}

import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Bot, ChevronRight } from 'lucide-react'
import { AppLayout } from '@/components/layout/AppLayout'
import { ChatBox } from '@/components/chat/ChatBox'
import { FileUploader } from '@/components/rag/FileUploader'
import { getAgent } from '@/lib/agents'

export default function AgentWorkspace() {
  const { id } = useParams<{ id: string }>()
  const agent = getAgent(id)

  if (!agent) return <Navigate to="/agents" replace />

  const Icon = agent.icon
  return (
    <AppLayout className="md:flex md:flex-col md:overflow-hidden">
      <div className="mx-auto flex h-[calc(100dvh-10.5rem)] min-h-[480px] w-full max-w-[1500px] flex-col md:h-full md:min-h-0">
        <header className="mb-5 flex shrink-0 items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="min-w-0">
            <Link to="/agents" className="mb-3 inline-flex items-center gap-1.5 text-xs text-white/40 transition hover:text-white/75">
              <ArrowLeft size={14} /> All agents
            </Link>
            <div className="flex items-center gap-3">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${agent.accent}`}>
                <Icon size={19} />
              </span>
              <div className="min-w-0">
                <h1 className="truncate text-lg font-semibold text-white">{agent.name}</h1>
                <p className="truncate text-xs text-white/45">{agent.prompt}</p>
              </div>
            </div>
          </div>
          <Link to="/settings" className="hidden shrink-0 items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/55 transition hover:bg-white/[0.05] sm:inline-flex">
            Configure AI <ArrowUpRight size={14} />
          </Link>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-4 lg:flex-row">
          {agent.id === 'rag' && (
            <aside className="shrink-0 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 lg:w-[280px]">
              <div className="mb-4 flex items-center gap-2 text-sm font-medium text-white">
                <Bot size={16} className="text-rose-300" /> Document context
              </div>
              <p className="mb-4 text-xs leading-5 text-white/45">Upload a PDF or text file, then ask the agent questions about its contents.</p>
              <FileUploader />
            </aside>
          )}
          <section aria-label={`${agent.shortName} chat`} className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090b0f]">
            <div className="flex shrink-0 items-center gap-2 border-b border-white/[0.07] px-4 py-3 text-xs text-white/40">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              New conversation
              <ChevronRight size={13} />
              <span className="text-white/65">{agent.shortName}</span>
            </div>
            <ChatBox key={agent.id} agentId={agent.id} />
          </section>
        </div>
      </div>
    </AppLayout>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowUp, Bot, FileText, Lightbulb, Search, Settings2, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { getAgent } from '@/lib/agents'

type Message = {
  id: string | number
  role: 'user' | 'assistant'
  content: string
}

const suggestions = [
  { icon: Search, label: 'Help me explore an idea' },
  { icon: FileText, label: 'Summarize this for me' },
  { icon: Lightbulb, label: 'Give me a few starting points' },
]

async function responseError(response: Response) {
  const text = await response.text()
  return text || `Request failed (${response.status})`
}

export function ChatBox({ agentId }: { agentId: string }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSessionLoading, setIsSessionLoading] = useState(true)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [requestError, setRequestError] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const agent = getAgent(agentId)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    const controller = new AbortController()

    const initSession = async () => {
      try {
        const nvidiaKey = localStorage.getItem('NVIDIA_API_KEY') || ''
        const response = await fetch('/api/chat/sessions/', {
          method: 'POST',
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            'X-Nvidia-Api-Key': nvidiaKey,
          },
          body: JSON.stringify({ title: `New ${agentId} Chat`, agent_type: agentId }),
        })
        if (!response.ok) throw new Error(await responseError(response))

        const data = await response.json() as { id?: string | number; messages?: Message[] }
        if (data.id === undefined || data.id === null) {
          throw new Error('The server did not return a chat session ID.')
        }
        setSessionId(String(data.id))
        if (Array.isArray(data.messages)) setMessages(data.messages)
      } catch (error) {
        if (!controller.signal.aborted) {
          setRequestError(error instanceof Error ? error.message : 'Could not start a chat session.')
        }
      } finally {
        if (!controller.signal.aborted) setIsSessionLoading(false)
      }
    }

    void initSession()
    return () => controller.abort()
  }, [agentId])

  const handleSend = async () => {
    const userMsg = input.trim()
    if (!userMsg || !sessionId || isLoading) return

    setInput('')
    setRequestError('')
    const tempId = `local-${Date.now()}`
    setMessages((current) => [...current, { id: tempId, role: 'user', content: userMsg }])
    setIsLoading(true)

    try {
      const nvidiaKey = localStorage.getItem('NVIDIA_API_KEY') || ''
      const sendResponse = await fetch(`/api/chat/sessions/${sessionId}/messages/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Nvidia-Api-Key': nvidiaKey,
        },
        body: JSON.stringify({ role: 'user', content: userMsg }),
      })
      if (!sendResponse.ok) throw new Error(await responseError(sendResponse))

      const messagesResponse = await fetch(`/api/chat/sessions/${sessionId}/messages/`)
      if (!messagesResponse.ok) throw new Error(await responseError(messagesResponse))
      const data = await messagesResponse.json() as Message[]
      if (!Array.isArray(data)) throw new Error('The server returned an unexpected message list.')
      setMessages(data)
    } catch (error) {
      setMessages((current) => current.filter((message) => message.id !== tempId))
      setInput(userMsg)
      setRequestError(error instanceof Error ? error.message : 'The message could not be sent.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-transparent text-white">
      <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-7">
        {isSessionLoading && (
          <div className="flex h-full min-h-40 items-center justify-center gap-3 text-sm text-white/45">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/15 border-t-sky-300" />
            Preparing your conversation…
          </div>
        )}

        {!isSessionLoading && requestError && !sessionId && (
          <div role="alert" className="mx-auto mt-10 max-w-md rounded-2xl border border-rose-300/15 bg-rose-300/[0.05] p-5 text-center">
            <Bot size={22} className="mx-auto text-rose-200" />
            <h2 className="mt-3 font-medium text-white">Could not start this chat</h2>
            <p className="mt-2 break-words text-xs leading-5 text-white/50">{requestError}</p>
            <Link to="/settings" className="mt-4 inline-flex items-center gap-2 text-xs text-sky-200 hover:text-sky-100">
              <Settings2 size={14} /> Check provider settings
            </Link>
          </div>
        )}

        {!isSessionLoading && sessionId && messages.length === 0 && (
          <div className="mx-auto flex min-h-full max-w-2xl flex-col justify-center py-8">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-300/15 bg-sky-300/[0.07] text-sky-200">
              <Bot size={22} />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-white">Let’s get started.</h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-white/45">
              {agent?.prompt ?? 'What would you like help with today?'}
            </p>
            <div className="mt-7 grid gap-2 sm:grid-cols-3">
              {suggestions.map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setInput(label)}
                  className="flex min-h-16 items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 text-left text-xs leading-5 text-white/55 transition hover:border-white/15 hover:bg-white/[0.05] hover:text-white/80"
                >
                  <Icon size={15} className="shrink-0 text-white/35" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.length > 0 && (
          <div className="mx-auto max-w-3xl space-y-5">
            {messages.map((message) => (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                  message.role === 'user' ? 'bg-white/[0.09] text-white/75' : 'bg-sky-300/10 text-sky-200'
                }`}>
                  {message.role === 'user' ? <User size={15} /> : <Bot size={16} />}
                </div>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                  message.role === 'user' ? 'bg-white/[0.07] text-white' : 'text-white/75'
                }`}>
                  {message.role === 'assistant' ? (
                    <div className="prose prose-invert prose-sm max-w-none prose-p:leading-6 prose-pre:overflow-x-auto prose-pre:rounded-xl prose-pre:border prose-pre:border-white/10 prose-pre:bg-black/40">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
                    </div>
                  ) : message.content}
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <div className="flex items-center gap-3 text-xs text-white/40">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-300/10 text-sky-200"><Bot size={16} /></span>
                Thinking…
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}

        {requestError && sessionId && (
          <p role="alert" className="mx-auto mt-4 max-w-3xl rounded-xl border border-rose-300/15 bg-rose-300/[0.05] px-4 py-3 text-xs text-rose-200">
            {requestError} Your draft is back in the input so you can retry.
          </p>
        )}
      </div>

      <div className="shrink-0 border-t border-white/[0.07] p-3 sm:p-4">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.035] p-2 transition focus-within:border-white/20">
            <Input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  void handleSend()
                }
              }}
              disabled={!sessionId || isSessionLoading}
              aria-label="Message"
              placeholder={sessionId ? 'Ask anything…' : 'Waiting for chat…'}
              className="h-10 min-w-0 border-0 bg-transparent text-sm text-white shadow-none placeholder:text-white/35 focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Button
              onClick={() => void handleSend()}
              disabled={isLoading || !input.trim() || !sessionId}
              aria-label="Send message"
              className="h-9 w-9 shrink-0 rounded-xl bg-sky-300 p-0 text-slate-950 hover:bg-sky-200 disabled:bg-white/10 disabled:text-white/30"
            >
              <ArrowUp size={17} />
            </Button>
          </div>
          <p className="mt-2 text-center text-[10px] text-white/30">AI responses can be inaccurate. Review important information.</p>
        </div>
      </div>
    </div>
  )
}

import { Bot, Code2, FileText, Search, Workflow, type LucideIcon } from 'lucide-react'

export type Agent = {
  id: string
  name: string
  shortName: string
  description: string
  prompt: string
  icon: LucideIcon
  accent: string
  badge: string
}

export const agents: Agent[] = [
  {
    id: 'research',
    name: 'Research agent',
    shortName: 'Research',
    description: 'Explore a topic, organize the key details, and turn questions into clear explanations.',
    prompt: 'A focused assistant for research and clear, factual explanations.',
    icon: Search,
    accent: 'text-sky-300 bg-sky-400/10 border-sky-300/20',
    badge: 'Explore',
  },
  {
    id: 'coding',
    name: 'Coding agent',
    shortName: 'Coding',
    description: 'Work through code questions, debug errors, and plan implementation steps.',
    prompt: 'A practical assistant for coding, debugging, and reviewing ideas.',
    icon: Code2,
    accent: 'text-violet-300 bg-violet-400/10 border-violet-300/20',
    badge: 'Build',
  },
  {
    id: 'content',
    name: 'Content agent',
    shortName: 'Content',
    description: 'Shape rough ideas into useful drafts, outlines, and polished written content.',
    prompt: 'A writing partner for drafting, editing, and structuring content.',
    icon: FileText,
    accent: 'text-amber-300 bg-amber-400/10 border-amber-300/20',
    badge: 'Create',
  },
  {
    id: 'automation',
    name: 'Automation agent',
    shortName: 'Automation',
    description: 'Break down repetitive work into clear, repeatable workflows and checklists.',
    prompt: 'A workflow assistant for organizing tasks and automation ideas.',
    icon: Workflow,
    accent: 'text-emerald-300 bg-emerald-400/10 border-emerald-300/20',
    badge: 'Optimize',
  },
  {
    id: 'rag',
    name: 'Document agent',
    shortName: 'Documents',
    description: 'Upload a document and ask questions about the text it contains.',
    prompt: 'An assistant for discussing uploaded documents.',
    icon: Bot,
    accent: 'text-rose-300 bg-rose-400/10 border-rose-300/20',
    badge: 'Documents',
  },
]

export function getAgent(id: string | undefined) {
  return agents.find((agent) => agent.id === id)
}

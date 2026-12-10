import type { ReactNode } from 'react'
import { Sidebar } from '@/components/layout/Sidebar'

export function AppLayout({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className="min-h-screen bg-canvas text-ink md:flex md:h-screen md:overflow-hidden">
      <Sidebar />
      <main className={`min-w-0 flex-1 px-5 pb-24 pt-20 sm:px-8 md:overflow-y-auto md:px-10 md:pb-10 md:pt-9 ${className}`}>
        {children}
      </main>
    </div>
  )
}

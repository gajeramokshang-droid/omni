import { useState } from 'react'
import { KeyRound, Save, ShieldCheck, Sparkles } from 'lucide-react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function Settings() {
  const [nvidiaKey, setNvidiaKey] = useState(() => localStorage.getItem('NVIDIA_API_KEY') || '')
  const [notice, setNotice] = useState('')
  const [hasError, setHasError] = useState(false)

  const handleSave = () => {
    try {
      if (nvidiaKey.trim()) {
        localStorage.setItem('NVIDIA_API_KEY', nvidiaKey.trim())
      } else {
        localStorage.removeItem('NVIDIA_API_KEY')
      }
      setHasError(false)
      setNotice(nvidiaKey.trim() ? 'NVIDIA key saved in this browser.' : 'NVIDIA key removed from this browser.')
    } catch {
      setHasError(true)
      setNotice('Could not save this key in browser storage. Check your browser privacy settings.')
    }
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="mb-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-sky-300">
            <Sparkles size={14} /> Workspace preferences
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Settings</h1>
          <p className="mt-3 text-sm leading-6 text-white/50">Manage provider access and application preferences.</p>
        </div>

        <Card className="overflow-hidden rounded-2xl border-white/[0.09] bg-[#0b0d11] text-white shadow-none">
          <CardHeader className="border-b border-white/[0.07] p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-300/15 bg-sky-300/[0.08] text-sky-200">
                <KeyRound size={18} />
              </span>
              <div>
                <CardTitle className="text-base font-semibold text-white">AI provider</CardTitle>
                <CardDescription className="mt-1 text-xs text-white/45">Configure an NVIDIA NIM key for chat requests.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-5 p-5 sm:p-6">
            <div>
              <label htmlFor="nvidia-key" className="mb-2 block text-sm font-medium text-white/80">NVIDIA NIM API key</label>
              <Input
                id="nvidia-key"
                type="password"
                autoComplete="new-password"
                value={nvidiaKey}
                onChange={(event) => {
                  setNvidiaKey(event.target.value)
                  setNotice('')
                }}
                placeholder="nvapi-..."
                className="h-11 rounded-xl border-white/10 bg-black/30 text-sm text-white placeholder:text-white/30 focus-visible:ring-sky-300/40"
              />
              <p className="mt-2 text-xs leading-5 text-white/40">Used for NVIDIA NIM chat when a Groq key is not configured on the backend.</p>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-amber-200/10 bg-amber-100/[0.035] p-4 sm:flex-row">
              <ShieldCheck size={18} className="shrink-0 text-amber-200/75" />
              <p className="text-xs leading-5 text-white/50">
                The key is saved in this browser and sent to the backend with chat requests. Do not save it on a shared or public device. For a deployed app, configure provider keys securely on the server.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button onClick={handleSave} className="h-10 rounded-xl bg-white px-4 text-sm font-medium text-black hover:bg-slate-200">
                <Save size={15} className="mr-2" /> Save provider key
              </Button>
              {notice && <p role={hasError ? 'alert' : 'status'} className={`text-xs ${hasError ? 'text-rose-300' : 'text-emerald-300'}`}>{notice}</p>}
            </div>
          </CardContent>
        </Card>

        <div className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
          <h2 className="text-sm font-medium text-white">Backend provider setup</h2>
          <p className="mt-2 text-sm leading-6 text-white/45">
            Groq is configured with <code className="rounded bg-white/[0.07] px-1.5 py-0.5 text-xs text-white/70">GROQ_API_KEY</code> in the backend environment. If set, it takes priority over the NVIDIA key.
          </p>
        </div>
      </div>
    </AppLayout>
  )
}

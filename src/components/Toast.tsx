import { CheckCircle2 } from 'lucide-react'

interface ToastProps {
  message: string | null
}

export function Toast({ message }: ToastProps) {
  if (!message) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2"
    >
      <div className="flex items-center gap-2.5 rounded-xl border border-[#22c55e]/50 bg-[#0d1611]/95 px-4 py-3 font-mono text-xs text-zinc-100 shadow-[0_12px_36px_rgba(0,0,0,0.75)] backdrop-blur-md">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22c55e]" />
        <span className="leading-snug">{message}</span>
      </div>
    </div>
  )
}

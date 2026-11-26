import { useCallback, useEffect, useRef, useState } from 'react'
import { BootHero } from '../components/BootHero'
import { DeliveryVoucher } from '../components/DeliveryVoucher'
import { HardwareReveal } from '../components/HardwareReveal'
import { ProjectSelector } from '../components/ProjectSelector'
import { Toast } from '../components/Toast'
import { getDisplayName, GIFT_CONFIG } from '../config'

export function HomePage() {
  const [unlocked, setUnlocked] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const revealAnchorRef = useRef<HTMLDivElement | null>(null)
  const name = getDisplayName()

  useEffect(() => {
    document.title = `${name.toUpperCase()} v${GIFT_CONFIG.age}.0 // Terminal de Entrega`
  }, [name])

  const handleUnlock = useCallback(() => {
    if (!unlocked) {
      setUnlocked(true)
      window.setTimeout(() => {
        revealAnchorRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }, 120)
    } else {
      revealAnchorRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }, [unlocked])

  const showToast = useCallback((projectTitle: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current)
    }
    setToastMessage(`Prompt copiado (${projectTitle}) — listo para pegar en tu IA.`)
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null)
    }, 3000)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  return (
    <div className="bg-pcb-grid min-h-dvh">
      <main className="mx-auto w-full max-w-md px-4">
        <BootHero name={name} unlocked={unlocked} onUnlock={handleUnlock} />

        {unlocked && (
          <div ref={revealAnchorRef} className="space-y-2">
            {/* Hairline terminal separator */}
            <div className="flex items-center gap-3 py-1 font-mono text-[10px] text-zinc-600">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-800 to-zinc-800" />
              <span>PAYLOAD://UNPACKED</span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-zinc-800 to-zinc-800" />
            </div>

            <HardwareReveal />

            <div className="flex items-center gap-3 py-1 font-mono text-[10px] text-zinc-600">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-800 to-zinc-800" />
              <span>PROJECTS://SELECT</span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-zinc-800 to-zinc-800" />
            </div>

            <ProjectSelector onCopySuccess={showToast} />

            <DeliveryVoucher name={name} />
          </div>
        )}
      </main>

      <Toast message={toastMessage} />
    </div>
  )
}

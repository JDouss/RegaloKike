import { useCallback, useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { BootHero } from '../components/BootHero'
import { DeliveryVoucher } from '../components/DeliveryVoucher'
import { HardwareReveal } from '../components/HardwareReveal'
import { ProjectSelector } from '../components/ProjectSelector'
import { Toast } from '../components/Toast'
import { getDisplayName, GIFT_CONFIG } from '../config'
import { useLoudLoopAudio } from '../hooks/useLoudLoopAudio'

export function HomePage() {
  const [unlocked, setUnlocked] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const revealAnchorRef = useRef<HTMLDivElement | null>(null)
  const name = getDisplayName()

  const audioSrc = `${import.meta.env.BASE_URL}musica.mp3`
  const { audioRef, isPlaying, isMuted, startAudio, toggleMute } =
    useLoudLoopAudio()

  useEffect(() => {
    document.title = `${name.toUpperCase()} // ${GIFT_CONFIG.editionLabel}`
  }, [name])

  const handleUnlock = useCallback(() => {
    startAudio()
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
  }, [startAudio, unlocked])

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
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        playsInline
        preload="auto"
      />

      {/* Floating discreet volume toggle once audio starts playing */}
      {(isPlaying || isMuted) && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Activar sonido' : 'Silenciar sonido'}
          className="fixed top-3 right-3 z-40 inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-[#111216]/90 px-2.5 py-1.5 font-mono text-[10px] text-zinc-300 shadow-lg backdrop-blur-md transition hover:border-zinc-600 active:scale-95"
        >
          {isMuted ? (
            <>
              <VolumeX className="h-3.5 w-3.5 text-[#e11d48]" />
              <span>MUTE</span>
            </>
          ) : (
            <>
              <Volume2 className="h-3.5 w-3.5 text-[#22c55e]" />
              <span>MAX</span>
            </>
          )}
        </button>
      )}

      <main className="mx-auto w-full max-w-md px-4">
        <BootHero
          name={name}
          unlocked={unlocked}
          onUnlock={handleUnlock}
          onInteract={startAudio}
        />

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

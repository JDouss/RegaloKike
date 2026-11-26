import { useEffect, useState } from 'react'
import { ChevronDown, LockOpen, SkipForward, Sparkles, Terminal } from 'lucide-react'
import { GIFT_CONFIG } from '../config'

interface BootHeroProps {
  name: string
  unlocked: boolean
  onUnlock: () => void
  onInteract?: () => void
}

interface Spark {
  id: number
  tx: string
  ty: string
  color: string
}

const SPARKS: Spark[] = [
  { id: 1, tx: '-64px', ty: '-42px', color: '#22c55e' },
  { id: 2, tx: '68px', ty: '-38px', color: '#e11d48' },
  { id: 3, tx: '-42px', ty: '-64px', color: '#e11d48' },
  { id: 4, tx: '48px', ty: '-60px', color: '#22c55e' },
  { id: 5, tx: '-76px', ty: '10px', color: '#4ade80' },
  { id: 6, tx: '78px', ty: '14px', color: '#fb7185' },
  { id: 7, tx: '0px', ty: '-72px', color: '#22c55e' },
  { id: 8, tx: '-24px', ty: '44px', color: '#e11d48' },
  { id: 9, tx: '28px', ty: '42px', color: '#22c55e' },
]

export function BootHero({ name, unlocked, onUnlock, onInteract }: BootHeroProps) {
  const [step, setStep] = useState(0)
  const [bursting, setBursting] = useState(false)

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStep((s) => Math.max(s, 1)), 180),
      window.setTimeout(() => setStep((s) => Math.max(s, 2)), 820),
      window.setTimeout(() => setStep((s) => Math.max(s, 3)), 1450),
      window.setTimeout(() => setStep((s) => Math.max(s, 4)), 2050),
      window.setTimeout(() => setStep((s) => Math.max(s, 5)), 2450),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  const bootDone = step >= 5

  const handleSkip = () => {
    onInteract?.()
    setStep(5)
  }

  const handleUnlockClick = () => {
    onInteract?.()
    if (!unlocked) {
      setBursting(true)
      window.setTimeout(() => setBursting(false), 800)
    }
    onUnlock()
  }

  const username = name.toLowerCase().replace(/\s+/g, '')

  return (
    <section
      className={`relative flex flex-col justify-center transition-all duration-500 ${
        unlocked ? 'pt-6 pb-8' : 'min-h-[calc(100dvh-2rem)] py-8'
      }`}
    >
      {/* Top status bar */}
      <div className="mb-4 flex items-center justify-between px-1 font-mono text-[11px] text-zinc-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#22c55e] shadow-[0_0_8px_#22c55e]" />
          <span>SYS://AMIGO-INVISIBLE</span>
        </span>
        <span className="rounded border border-zinc-800 bg-zinc-900/70 px-2 py-0.5 text-zinc-400">
          {GIFT_CONFIG.editionBadge}
        </span>
      </div>

      {/* Terminal Window */}
      <div className="overflow-hidden rounded-2xl border border-[#1f222c] bg-[#111216]/95 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md">
        {/* Terminal Header Chrome */}
        <div className="flex items-center justify-between border-b border-[#1d2029] bg-[#15171d] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#e11d48]/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]/85" />
            </div>
            <span className="ml-1.5 flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
              <Terminal className="h-3 w-3 text-[#22c55e]" />
              {username}@zero2w:~
            </span>
          </div>

          {!bootDone && (
            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex items-center gap-1 rounded-md border border-zinc-700/80 bg-zinc-800/70 px-2 py-0.5 font-mono text-[11px] text-zinc-300 transition hover:border-zinc-500 hover:text-white active:scale-95"
            >
              Saltar
              <SkipForward className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* Boot Console Body */}
        <div className="space-y-3 p-4 font-mono text-[13px] leading-relaxed sm:p-5 sm:text-sm">
          <div className="text-[11px] text-zinc-500">
            Linux pi-zero2w 6.6-arm64 #XMAS-PREEMPT · tty1
          </div>

          {step >= 1 && (
            <div className="animate-reveal flex items-start gap-2 text-zinc-200">
              <span className="select-none text-[#22c55e]">&gt;</span>
              <p className="flex-1">
                Cargando perfil:{' '}
                <span className="font-semibold text-white">
                  {name} ({GIFT_CONFIG.editionLabel})
                </span>
                ...{' '}
                <span className="ml-1 inline-block rounded bg-[#22c55e]/15 px-1.5 py-0.5 text-[11px] font-semibold text-[#22c55e]">
                  OK
                </span>
              </p>
            </div>
          )}

          {step >= 2 && (
            <div className="animate-reveal flex items-start gap-2 text-zinc-200">
              <span className="select-none text-[#22c55e]">&gt;</span>
              <p className="flex-1">
                Módulos detectados:{' '}
                <span className="font-semibold text-[#4ade80]">
                  {GIFT_CONFIG.modules.join(', ')}.
                </span>
              </p>
            </div>
          )}

          {step >= 3 && (
            <div className="animate-reveal flex items-start gap-2 text-zinc-400">
              <span className="select-none text-zinc-500">&gt;</span>
              <p className="flex-1 text-xs">
                Evaluando probabilidad de extravío esta noche...{' '}
                <span className="text-amber-400">99.4%</span>
              </p>
            </div>
          )}

          {step >= 4 && (
            <div className="animate-reveal flex items-start gap-2 text-zinc-200">
              <span className="select-none text-[#e11d48]">&gt;</span>
              <p className="flex-1">
                Estado de entrega:{' '}
                <span className="rounded bg-[#e11d48]/15 px-1.5 py-0.5 font-semibold text-[#fb7185]">
                  RETENIDO
                </span>{' '}
                <span className="text-zinc-300">
                  (modo jaleo activado para que no lo pierdas esta noche).
                </span>
              </p>
            </div>
          )}

          {!bootDone && (
            <div className="flex items-center gap-1.5 pt-1 text-xs text-zinc-500">
              <span className="text-[#22c55e]">$</span>
              <span>verificando payload</span>
              <span className="animate-cursor inline-block h-3.5 w-2 bg-[#22c55e]" />
            </div>
          )}

          {bootDone && (
            <div className="animate-reveal pt-2">
              <div className="mb-4 flex items-center gap-2 border-t border-dashed border-zinc-800 pt-3 text-xs text-zinc-400">
                <span className="text-[#22c55e]">$</span>
                <span>./unlock_amigo_invisible.sh --user={username}</span>
                <span className="animate-cursor inline-block h-3.5 w-1.5 bg-[#22c55e]" />
              </div>

              <div className="relative flex justify-center">
                {/* Micro spark burst on unlock */}
                {bursting && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    {SPARKS.map((spark) => (
                      <span
                        key={spark.id}
                        className="animate-spark absolute h-2 w-2 rounded-full"
                        style={
                          {
                            backgroundColor: spark.color,
                            '--tx': spark.tx,
                            '--ty': spark.ty,
                          } as React.CSSProperties
                        }
                      />
                    ))}
                  </div>
                )}

                {!unlocked ? (
                  <button
                    type="button"
                    onClick={handleUnlockClick}
                    className="animate-glow-cta group relative flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#e11d48] to-[#be123c] px-6 py-4 font-mono text-sm font-bold tracking-wide text-white transition active:scale-[0.98]"
                  >
                    <LockOpen className="h-4 w-4 transition-transform group-hover:-rotate-12" />
                    <span>DESBLOQUEAR REGALO</span>
                    <Sparkles className="h-4 w-4 text-rose-200" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleUnlockClick}
                    className="flex w-full items-center justify-between rounded-xl border border-[#22c55e]/35 bg-[#22c55e]/10 px-4 py-3 font-mono text-xs text-[#4ade80] transition hover:bg-[#22c55e]/15"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                      PAYLOAD DESBLOQUEADO · VER ESPECIFICACIONES
                    </span>
                    <ChevronDown className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {!unlocked && (
        <p className="mt-4 text-center font-mono text-[11px] text-zinc-600">
          ¡Feliz Navidad, {name}! Pulsa arriba cuando tengas una mano libre.
        </p>
      )}
    </section>
  )
}

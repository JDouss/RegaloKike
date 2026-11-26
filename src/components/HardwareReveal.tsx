import { Box, Cpu, HardDrive, ShieldAlert, Zap } from 'lucide-react'
import { GIFT_CONFIG } from '../config'
import { PiZeroSvg } from './PiZeroSvg'

const SPEC_ICONS = [Cpu, Box, Zap, HardDrive]

export function HardwareReveal() {
  return (
    <section
      id="hardware"
      className="animate-reveal scroll-mt-4 space-y-5 py-6"
    >
      {/* Section Header */}
      <div className="space-y-2 px-1">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#e11d48]/35 bg-[#e11d48]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#fb7185]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e11d48]" />
          Hardware Desbloqueado
        </div>
        <h1 className="font-mono text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Tu propia{' '}
          <span className="bg-gradient-to-r from-[#fb7185] to-[#e11d48] bg-clip-text text-transparent">
            Raspberry Pi Zero 2 W
          </span>
        </h1>
        <p className="text-sm leading-relaxed text-zinc-400">
          Un mini servidor Linux del tamaño de un chicle para cacharrear con tus
          proyectos 24/7. El paquete completo te espera a salvo para mañana.
        </p>
      </div>

      {/* Spec Sheet Card */}
      <div className="overflow-hidden rounded-2xl border border-[#1f222c] bg-[#111216] shadow-[0_16px_44px_rgba(0,0,0,0.5)]">
        {/* Top blueprint header */}
        <div className="flex items-center justify-between border-b border-[#1d2029] bg-[#14161c] px-4 py-2.5 font-mono text-[11px]">
          <span className="text-zinc-400">SPEC_SHEET // KIT_COMPLETO</span>
          <span className="text-[#22c55e]">4/4 ITEMS OK</span>
        </div>

        {/* Hardware PCB Schematic */}
        <div className="border-b border-[#1d2029] bg-[#0c0d11] px-4 py-4">
          <PiZeroSvg />
        </div>

        {/* Included Items List */}
        <div className="divide-y divide-[#1b1e27]">
          {GIFT_CONFIG.hardwareSpecs.map((item, idx) => {
            const Icon = SPEC_ICONS[idx] ?? Cpu
            const isRaspberryAccent = idx === 0
            return (
              <div
                key={item.code}
                className="flex items-start gap-3.5 px-4 py-3.5 transition hover:bg-white/[0.015]"
              >
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                    isRaspberryAccent
                      ? 'border-[#e11d48]/35 bg-[#e11d48]/10 text-[#fb7185]'
                      : 'border-[#22c55e]/25 bg-[#22c55e]/10 text-[#4ade80]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-600">
                      {item.code}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-zinc-100">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">{item.detail}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Humorous Sysadmin Note */}
        <div className="border-t border-[#1d2029] bg-[#0d120f] p-4">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#22c55e]" />
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#22c55e]">
                // Nota de rendimiento &amp; supervivencia
              </p>
              <p className="text-xs leading-relaxed text-zinc-300">
                {GIFT_CONFIG.humorousNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

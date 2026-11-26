import { useState } from 'react'
import { ExternalLink, MessageCircle, Printer, Ticket } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buildWhatsAppUrl, GIFT_CONFIG } from '../config'

interface DeliveryVoucherProps {
  name: string
}

export function DeliveryVoucher({ name }: DeliveryVoucherProps) {
  const [selectedMsgId, setSelectedMsgId] = useState<string>(
    GIFT_CONFIG.claimMessages[0].id,
  )

  const activeMessage =
    GIFT_CONFIG.claimMessages.find((m) => m.id === selectedMsgId) ??
    GIFT_CONFIG.claimMessages[0]

  const whatsappHref = buildWhatsAppUrl(activeMessage.text)

  return (
    <footer id="vale" className="animate-reveal space-y-5 pt-6 pb-12">
      {/* Boarding-pass / Custody Voucher Card */}
      <div className="relative overflow-hidden rounded-2xl border border-[#22c55e]/30 bg-gradient-to-b from-[#111514] to-[#0e0f13] shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
        {/* Top strip */}
        <div className="flex items-center justify-between border-b border-dashed border-zinc-800 bg-[#131816] px-4 py-3 font-mono text-[11px]">
          <span className="inline-flex items-center gap-2 font-semibold text-[#4ade80]">
            <Ticket className="h-3.5 w-3.5" />
            VALE DE ENTREGA FÍSICA
          </span>
          <span className="rounded bg-[#e11d48]/15 px-2 py-0.5 text-[10px] font-semibold text-[#fb7185]">
            {GIFT_CONFIG.voucherCode}
          </span>
        </div>

        {/* Body */}
        <div className="space-y-4 p-4 sm:p-5">
          <div className="space-y-1.5">
            <h2 className="font-mono text-lg font-bold text-white">
              Custodia segura hasta mañana
            </h2>
            <p className="text-xs leading-relaxed text-zinc-400">
              Hoy céntrate en disfrutar la cena de Navidad, {name}. Mañana
              cuando vuelvas a tener cobertura mental, elige excusa y reclama tu
              paquete oficial.
            </p>
          </div>

          {/* Funny preset selector */}
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Elige tu mensaje de rescate por WhatsApp:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {GIFT_CONFIG.claimMessages.map((msg) => {
                const active = msg.id === selectedMsgId
                return (
                  <button
                    key={msg.id}
                    type="button"
                    onClick={() => setSelectedMsgId(msg.id)}
                    className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition active:scale-95 ${
                      active
                        ? 'border-[#22c55e]/60 bg-[#22c55e]/15 text-[#4ade80]'
                        : 'border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    {msg.label}
                  </button>
                )
              })}
            </div>

            {/* Live message preview */}
            <div className="rounded-xl border border-zinc-800/90 bg-[#0a0b0e] px-3.5 py-2.5 font-mono text-xs text-zinc-300">
              <span className="mr-1.5 text-[#22c55e]">&gt;</span>“
              {activeMessage.text}”
            </div>
          </div>

          {/* Primary WhatsApp CTA */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#22c55e] px-5 py-3.5 font-mono text-sm font-bold text-[#052e16] shadow-[0_0_24px_rgba(34,197,94,0.28)] transition hover:bg-[#4ade80] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4 stroke-[2.5]" />
            <span>RECLAMAR HARDWARE FÍSICO</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-75" />
          </a>

          {/* Fine print */}
          <div className="flex items-center justify-between border-t border-zinc-800/80 pt-3 font-mono text-[10px] text-zinc-500">
            <span>
              TITULAR: {name.toUpperCase()} // {GIFT_CONFIG.editionLabel}
            </span>
            <span>CADUCA: NUNCA</span>
          </div>
        </div>
      </div>

      {/* Subtle footer bar with discreet link to /tarjeta for printing */}
      <div className="flex items-center justify-between px-1 font-mono text-[11px] text-zinc-600">
        <span>echo &quot;¡Feliz Navidad, {name}!&quot;</span>
        <Link
          to="/tarjeta"
          className="inline-flex items-center gap-1.5 text-zinc-500 transition hover:text-zinc-300"
        >
          <Printer className="h-3 w-3" />
          <span>/tarjeta</span>
        </Link>
      </div>
    </footer>
  )
}

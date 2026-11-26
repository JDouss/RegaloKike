import { useEffect, useState } from 'react'
import { ArrowLeft, Moon, Printer, RotateCcw, Scissors, Sun } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { Link } from 'react-router-dom'
import { getDisplayName, GIFT_CONFIG } from '../config'

const HEADLINE_PRESETS = [
  'Tienes algo esperando (pero hoy toca celebrar)',
  'Tienes un paquete retenido (pero hoy toca liarla)',
  'Tienes un ??? esperando (pero hoy toca celebrar)',
  'Tienes un servidor esperando (pero hoy toca salir)',
]

export function CardPrintPage() {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
  const defaultOrigin =
    typeof window !== 'undefined'
      ? `${window.location.origin}${basePath}`
      : 'https://jdouss.github.io/RegaloKike'
  const defaultName = getDisplayName()

  const [targetUrl, setTargetUrl] = useState(defaultOrigin)
  const [recipientName, setRecipientName] = useState(defaultName)
  const [headline, setHeadline] = useState(HEADLINE_PRESETS[0])
  const [cardTheme, setCardTheme] = useState<'dark' | 'light'>('dark')
  const [printMode, setPrintMode] = useState<'a4' | 'direct'>('a4')

  useEffect(() => {
    document.title = `Tarjeta QR 85×55mm — ${recipientName} v${GIFT_CONFIG.age}.0`
  }, [recipientName])

  const cleanUrl = targetUrl.trim() || defaultOrigin
  const displayUrl = cleanUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
  const isDark = cardTheme === 'dark'

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="bg-pcb-grid min-h-dvh text-zinc-100">
      {/* Dynamic @page rule matching selected print mode */}
      <style>{`
        @media print {
          @page {
            size: ${printMode === 'direct' ? '85mm 55mm' : 'A4 portrait'};
            margin: 0;
          }
        }
      `}</style>

      {/* Top Navigation & Controls (hidden when printing) */}
      <div className="no-print mx-auto max-w-2xl px-4 pt-6 pb-8">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-zinc-700 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Volver al regalo</span>
          </Link>
          <span className="rounded-full border border-[#22c55e]/30 bg-[#22c55e]/10 px-2.5 py-1 font-mono text-[11px] text-[#4ade80]">
            85 × 55 mm · LISTO PARA IMPRIMIR
          </span>
        </div>

        <div className="mb-6 space-y-1.5">
          <h1 className="font-mono text-xl font-bold text-white sm:text-2xl">
            Generador de Tarjeta QR
          </h1>
          <p className="text-sm text-zinc-400">
            Ajusta la URL final de Vercel, elige tema oscuro o claro y dale a
            imprimir. Al imprimir se oculta todo excepto la tarjeta exacta de
            85 × 55 mm.
          </p>
        </div>

        {/* Control Panel */}
        <div className="space-y-4 rounded-2xl border border-[#1f222c] bg-[#111216] p-4 sm:p-5">
          {/* URL Input */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="qr-url"
                className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
              >
                URL del código QR (GitHub Pages o Vercel)
              </label>
              <button
                type="button"
                onClick={() => setTargetUrl(defaultOrigin)}
                className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-500 transition hover:text-zinc-300"
              >
                <RotateCcw className="h-3 w-3" />
                Usar URL actual
              </button>
            </div>
            <input
              id="qr-url"
              type="url"
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              placeholder="https://jdouss.github.io/RegaloKike"
              className="w-full rounded-xl border border-zinc-800 bg-[#0a0a0c] px-3.5 py-2.5 font-mono text-xs text-zinc-100 outline-none transition focus:border-[#22c55e]"
            />
          </div>

          {/* Name & Headline */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label
                htmlFor="card-name"
                className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
              >
                Nombre
              </label>
              <input
                id="card-name"
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-[#0a0a0c] px-3 py-2 font-mono text-xs text-zinc-100 outline-none transition focus:border-[#22c55e]"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label
                htmlFor="card-headline"
                className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
              >
                Titular de la tarjeta (sin spoiler)
              </label>
              <input
                id="card-headline"
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-[#0a0a0c] px-3 py-2 font-mono text-xs text-zinc-100 outline-none transition focus:border-[#22c55e]"
              />
            </div>
          </div>

          {/* Quick Headline Presets */}
          <div className="flex flex-wrap gap-1.5">
            {HEADLINE_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setHeadline(preset)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] transition ${
                  headline === preset
                    ? 'border-[#e11d48]/60 bg-[#e11d48]/15 text-[#fda4af]'
                    : 'border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          {/* Theme & Print Format toggles */}
          <div className="grid gap-3 pt-1 sm:grid-cols-2">
            <div className="space-y-1.5">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Estilo de tarjeta
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCardTheme('dark')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 font-mono text-xs transition ${
                    isDark
                      ? 'border-[#22c55e]/60 bg-[#22c55e]/15 text-[#4ade80]'
                      : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" />
                  Oscuro
                </button>
                <button
                  type="button"
                  onClick={() => setCardTheme('light')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 font-mono text-xs transition ${
                    !isDark
                      ? 'border-[#22c55e]/60 bg-[#22c55e]/15 text-[#4ade80]'
                      : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                  Claro
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Formato de impresión
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPrintMode('a4')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 font-mono text-xs transition ${
                    printMode === 'a4'
                      ? 'border-[#e11d48]/60 bg-[#e11d48]/15 text-[#fda4af]'
                      : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                  }`}
                >
                  <Scissors className="h-3.5 w-3.5" />
                  A4 + guías
                </button>
                <button
                  type="button"
                  onClick={() => setPrintMode('direct')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 font-mono text-xs transition ${
                    printMode === 'direct'
                      ? 'border-[#e11d48]/60 bg-[#e11d48]/15 text-[#fda4af]'
                      : 'border-zinc-800 bg-zinc-900 text-zinc-400'
                  }`}
                >
                  85×55 mm
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#22c55e] px-5 py-3 font-mono text-sm font-bold text-[#052e16] transition hover:bg-[#4ade80] active:scale-[0.98]"
          >
            <Printer className="h-4 w-4 stroke-[2.5]" />
            <span>IMPRIMIR TARJETA (85 × 55 mm)</span>
          </button>
        </div>
      </div>

      {/* Printable Stage */}
      <div
        className={`flex flex-col items-center justify-center px-4 pb-14 ${
          printMode === 'a4' ? 'print-stage-a4' : 'print-stage-direct'
        }`}
      >
        <p className="no-print mb-3 font-mono text-[11px] text-zinc-500">
          VISTA PREVIA A ESCALA REAL (85 mm × 55 mm)
        </p>

        {/* Wrapper with optional crop marks for A4 cutting */}
        <div className="relative p-3">
          {printMode === 'a4' && (
            <div aria-hidden="true" className="pointer-events-none">
              {/* Top-left crop mark */}
              <span className="absolute top-0 left-3 h-2.5 w-px bg-zinc-500/70 print:bg-zinc-400" />
              <span className="absolute top-3 left-0 h-px w-2.5 bg-zinc-500/70 print:bg-zinc-400" />
              {/* Top-right crop mark */}
              <span className="absolute top-0 right-3 h-2.5 w-px bg-zinc-500/70 print:bg-zinc-400" />
              <span className="absolute top-3 right-0 h-px w-2.5 bg-zinc-500/70 print:bg-zinc-400" />
              {/* Bottom-left crop mark */}
              <span className="absolute bottom-0 left-3 h-2.5 w-px bg-zinc-500/70 print:bg-zinc-400" />
              <span className="absolute bottom-3 left-0 h-px w-2.5 bg-zinc-500/70 print:bg-zinc-400" />
              {/* Bottom-right crop mark */}
              <span className="absolute right-3 bottom-0 h-2.5 w-px bg-zinc-500/70 print:bg-zinc-400" />
              <span className="absolute right-0 bottom-3 h-px w-2.5 bg-zinc-500/70 print:bg-zinc-400" />
            </div>
          )}

          {/* Actual 85mm x 55mm Business Card */}
          <div
            className={`business-card-85x55 relative flex h-[55mm] w-[85mm] items-stretch justify-between overflow-hidden rounded-lg border shadow-2xl ${
              isDark
                ? 'border-zinc-800 bg-[#0a0a0c] text-zinc-100'
                : 'border-zinc-300 bg-white text-zinc-900'
            }`}
          >
            {/* Subtle top accent bar */}
            <div
              className="absolute inset-x-0 top-0 h-[1.2mm]"
              style={{
                background: 'linear-gradient(90deg, #22c55e 0%, #e11d48 100%)',
              }}
            />

            {/* Left text column */}
            <div className="flex flex-1 flex-col justify-between py-[4.5mm] pr-[2.5mm] pl-[5mm]">
              <div className="flex items-center gap-1.5 font-mono text-[7pt] tracking-wider">
                <span
                  className="inline-block h-[1.8mm] w-[1.8mm] rounded-full"
                  style={{ backgroundColor: '#22c55e' }}
                />
                <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>
                  {(recipientName || 'KIKE').toUpperCase()} v{GIFT_CONFIG.age}.0
                </span>
              </div>

              <div className="space-y-[1.8mm]">
                <h2
                  className={`font-mono text-[9.5pt] leading-[1.28] font-bold tracking-tight ${
                    isDark ? 'text-white' : 'text-zinc-950'
                  }`}
                >
                  {headline}
                </h2>
                <p
                  className={`font-sans text-[6.8pt] leading-snug ${
                    isDark ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  Escanea para desbloquear tu regalo.
                  <br />
                  Entrega física: mañana.
                </p>
              </div>

              <div className="flex items-center gap-1.5 font-mono text-[6.2pt]">
                <span
                  className="rounded px-1 py-0.5 font-semibold"
                  style={{
                    backgroundColor: isDark
                      ? 'rgba(225, 29, 72, 0.2)'
                      : 'rgba(225, 29, 72, 0.12)',
                    color: isDark ? '#fb7185' : '#be123c',
                  }}
                >
                  RETENIDO
                </span>
                <span
                  className={`max-w-[33mm] truncate ${
                    isDark ? 'text-zinc-500' : 'text-zinc-500'
                  }`}
                >
                  {displayUrl}
                </span>
              </div>
            </div>

            {/* Right QR Column */}
            <div
              className={`flex w-[32mm] shrink-0 flex-col items-center justify-center border-l px-[3mm] ${
                isDark
                  ? 'border-zinc-800/80 bg-[#111216]'
                  : 'border-zinc-200 bg-zinc-50'
              }`}
            >
              <div className="rounded-[2mm] bg-white p-[1.8mm] shadow-sm">
                <QRCodeSVG
                  value={cleanUrl}
                  size={84}
                  level="M"
                  bgColor="#ffffff"
                  fgColor="#0a0a0c"
                  style={{ width: '22mm', height: '22mm', display: 'block' }}
                />
              </div>
              <span
                className={`mt-[1.8mm] font-mono text-[5.8pt] tracking-widest uppercase ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                &gt; SCAN_ME
              </span>
            </div>
          </div>
        </div>

        <p className="no-print mt-3 max-w-md text-center font-mono text-[11px] text-zinc-500">
          Consejo: en el diálogo de impresión, activa{' '}
          <span className="text-zinc-300">“Gráficos en segundo plano”</span> y
          deja la escala al <span className="text-zinc-300">100%</span>.
        </p>
      </div>
    </div>
  )
}

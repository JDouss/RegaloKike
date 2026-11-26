import { useState } from 'react'
import {
  Check,
  ChevronDown,
  Copy,
  Cpu,
  Eye,
  EyeOff,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { PROJECTS, type ProjectIdea } from '../data/projects'

interface ProjectSelectorProps {
  onCopySuccess: (projectTitle: string) => void
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fallback below
    }
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  let copied = false
  try {
    copied = document.execCommand('copy')
  } finally {
    document.body.removeChild(textarea)
  }
  return copied
}

export function ProjectSelector({ onCopySuccess }: ProjectSelectorProps) {
  const [expandedId, setExpandedId] = useState<string>(PROJECTS[0].id)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [previewPromptId, setPreviewPromptId] = useState<string | null>(null)

  const handleToggle = (id: string) => {
    setExpandedId((current) => (current === id ? '' : id))
  }

  const handleCopyPrompt = async (project: ProjectIdea) => {
    const ok = await copyTextToClipboard(project.prompt)
    if (ok) {
      setCopiedId(project.id)
      onCopySuccess(project.title)
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === project.id ? null : curr))
      }, 2200)
    }
  }

  return (
    <section id="proyectos" className="animate-reveal space-y-5 py-6">
      {/* Section Header */}
      <div className="space-y-2 px-1">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#22c55e]/30 bg-[#22c55e]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4ade80]">
          <Sparkles className="h-3 w-3" />
          4 Proyectos · 512 MB Ready
        </div>
        <h2 className="font-mono text-2xl font-bold tracking-tight text-white">
          ¿Qué montamos primero?
        </h2>
        <p className="text-sm leading-relaxed text-zinc-400">
          Ideas pensadas para tus vicios que corren sobradas en 512 MB de RAM
          tirando de APIs de IA. Cada una trae su{' '}
          <span className="font-medium text-zinc-200">prompt de arranque</span>{' '}
          listo para pegar en ChatGPT, Claude o Cursor.
        </p>
      </div>

      {/* Expandable Cards */}
      <div className="space-y-3">
        {PROJECTS.map((project) => {
          const isOpen = expandedId === project.id
          const isCopied = copiedId === project.id
          const isPreviewing = previewPromptId === project.id
          const isRaspberry = project.accent === 'raspberry'

          return (
            <article
              key={project.id}
              className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                isOpen
                  ? isRaspberry
                    ? 'border-[#e11d48]/45 bg-[#121218] shadow-[0_12px_36px_rgba(225,29,72,0.12)]'
                    : 'border-[#22c55e]/45 bg-[#111414] shadow-[0_12px_36px_rgba(34,197,94,0.10)]'
                  : 'border-[#1f222c] bg-[#111216] hover:border-zinc-700'
              }`}
            >
              {/* Card Toggle Header */}
              <button
                type="button"
                onClick={() => handleToggle(project.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start gap-3.5 p-4 text-left transition active:bg-white/[0.02]"
              >
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold ${
                    isRaspberry
                      ? 'border-[#e11d48]/35 bg-[#e11d48]/10 text-[#fb7185]'
                      : 'border-[#22c55e]/30 bg-[#22c55e]/10 text-[#4ade80]'
                  }`}
                >
                  {project.index}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`font-mono text-[10px] font-semibold tracking-wider ${
                        isRaspberry ? 'text-[#fb7185]' : 'text-[#4ade80]'
                      }`}
                    >
                      {project.moduleTag}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded bg-zinc-800/90 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                      <Cpu className="h-2.5 w-2.5" />
                      {project.ramUsage}
                    </span>
                  </div>
                  <h3 className="mt-1 font-mono text-base font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                    {project.shortDesc}
                  </p>
                </div>

                <ChevronDown
                  className={`mt-1 h-5 w-5 shrink-0 text-zinc-500 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-zinc-200' : ''
                  }`}
                />
              </button>

              {/* Expanded Content */}
              {isOpen && (
                <div className="animate-reveal space-y-4 border-t border-white/[0.06] px-4 pt-3.5 pb-4">
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                      >
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                            isRaspberry ? 'bg-[#e11d48]' : 'bg-[#22c55e]'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-800 bg-[#0b0c10] px-2 py-1 font-mono text-[10px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                    <span className="rounded-md border border-zinc-800 bg-[#0b0c10] px-2 py-1 font-mono text-[10px] text-zinc-500">
                      ⏱ {project.setupTime}
                    </span>
                  </div>

                  {/* Optional Prompt Preview */}
                  {isPreviewing && (
                    <div className="rounded-xl border border-zinc-800 bg-[#08090c] p-3">
                      <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                        <Terminal className="h-3 w-3 text-[#22c55e]" />
                        <span>PROMPT LISTO PARA CHATGPT / CLAUDE / CURSOR</span>
                      </div>
                      <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-zinc-300">
                        {project.prompt}
                      </pre>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => handleCopyPrompt(project)}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 font-mono text-xs font-bold tracking-wide transition active:scale-[0.98] ${
                        isCopied
                          ? 'bg-[#22c55e] text-[#052e16]'
                          : isRaspberry
                            ? 'bg-[#e11d48] text-white hover:bg-[#f43f5e]'
                            : 'bg-[#22c55e] text-[#052e16] hover:bg-[#4ade80]'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-4 w-4 stroke-[2.5]" />
                          <span>PROMPT COPIADO AL PORTAPAPELES</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>COPIAR PROMPT DE ARRANQUE</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setPreviewPromptId((curr) =>
                          curr === project.id ? null : project.id,
                        )
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3.5 py-2.5 font-mono text-[11px] text-zinc-300 transition hover:border-zinc-700 hover:text-white active:scale-[0.98]"
                    >
                      {isPreviewing ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Ocultar</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Ver prompt</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function PiZeroSvg() {
  const gpioPins = Array.from({ length: 20 }, (_, i) => i)

  return (
    <div className="relative mx-auto w-full max-w-[330px] select-none py-2">
      {/* Ambient glow behind board */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-2xl bg-gradient-to-r from-[#22c55e]/15 via-transparent to-[#e11d48]/15 blur-2xl"
      />

      <svg
        viewBox="0 0 360 176"
        className="relative w-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
        role="img"
        aria-label="Esquema técnico de la Raspberry Pi Zero 2 W"
      >
        <defs>
          <linearGradient id="pcbBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f291e" />
            <stop offset="55%" stopColor="#0b1f17" />
            <stop offset="100%" stopColor="#091913" />
          </linearGradient>
          <linearGradient id="chipMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#262933" />
            <stop offset="100%" stopColor="#14161c" />
          </linearGradient>
          <linearGradient id="portMetal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#525866" />
            <stop offset="100%" stopColor="#2a2e38" />
          </linearGradient>
        </defs>

        {/* MicroSD sticking slightly out on the left */}
        <rect x="6" y="64" width="20" height="44" rx="2.5" fill="#1b1e27" stroke="#e11d48" strokeWidth="1.2" />
        <text
          x="16"
          y="90"
          textAnchor="middle"
          fill="#fda4af"
          fontSize="6"
          fontFamily="JetBrains Mono, monospace"
          transform="rotate(-90 16 86)"
        >
          64GB
        </text>

        {/* Main PCB Board */}
        <rect
          x="22"
          y="14"
          width="318"
          height="146"
          rx="14"
          fill="url(#pcbBody)"
          stroke="#22c55e"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Subtle circuit traces */}
        <g stroke="#22c55e" strokeOpacity="0.16" strokeWidth="1" fill="none">
          <path d="M84 52 H120 L132 64 H152" />
          <path d="M84 118 H122 L136 104 H152" />
          <path d="M212 88 H248 L260 76 H296" />
          <path d="M212 96 H244 L256 108 H292" />
          <path d="M180 42 V58" />
          <path d="M188 42 V58" />
        </g>

        {/* 4 Mounting holes with gold rings */}
        {[
          [38, 30],
          [324, 30],
          [38, 144],
          [324, 144],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="7.5" fill="#d4a74a" fillOpacity="0.85" />
            <circle cx={cx} cy={cy} r="4.3" fill="#0a0a0c" />
          </g>
        ))}

        {/* 40-pin GPIO Header (top edge) */}
        <rect
          x="66"
          y="20"
          width="228"
          height="22"
          rx="3"
          fill="#0a0d0c"
          stroke="#22c55e"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        {gpioPins.map((i) => {
          const x = 74 + i * 11.2
          return (
            <g key={i}>
              <circle cx={x} cy={27} r="2.2" fill="#e2b857" />
              <circle cx={x} cy={27} r="0.9" fill="#0a0a0c" />
              <circle cx={x} cy={35} r="2.2" fill="#e2b857" />
              <circle cx={x} cy={35} r="0.9" fill="#0a0a0c" />
            </g>
          )
        })}

        {/* MicroSD metal cage inside board */}
        <rect x="22" y="58" width="44" height="56" rx="3" fill="url(#portMetal)" stroke="#71717a" strokeOpacity="0.4" />
        <line x1="36" y1="62" x2="36" y2="110" stroke="#18181b" strokeWidth="1" strokeOpacity="0.45" />

        {/* Central RP3A0-AU SiP Chip */}
        <rect
          x="148"
          y="56"
          width="66"
          height="66"
          rx="5"
          fill="url(#chipMetal)"
          stroke="#3f4454"
          strokeWidth="1.2"
        />
        {/* Tiny raspberry accent dot on chip */}
        <circle cx="157" cy="65" r="2.5" fill="#e11d48" />
        <text
          x="181"
          y="85"
          textAnchor="middle"
          fill="#e4e4e7"
          fontSize="8.5"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          RP3A0-AU
        </text>
        <text
          x="181"
          y="97"
          textAnchor="middle"
          fill="#71717a"
          fontSize="6.5"
          fontFamily="JetBrains Mono, monospace"
        >
          QUAD · 512MB
        </text>
        <text
          x="181"
          y="108"
          textAnchor="middle"
          fill="#e11d48"
          fontSize="6"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          ZERO 2 W
        </text>

        {/* Wi-Fi / BT Metal Shield */}
        <rect
          x="246"
          y="58"
          width="48"
          height="36"
          rx="4"
          fill="url(#portMetal)"
          stroke="#a1a1aa"
          strokeOpacity="0.35"
        />
        <text
          x="270"
          y="74"
          textAnchor="middle"
          fill="#e4e4e7"
          fontSize="6.5"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          Wi-Fi
        </text>
        <text
          x="270"
          y="84"
          textAnchor="middle"
          fill="#cbd5e1"
          fontSize="5.8"
          fontFamily="JetBrains Mono, monospace"
        >
          BT 4.2
        </text>

        {/* CSI Camera connector (right edge) */}
        <rect x="320" y="64" width="20" height="44" rx="2" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <rect x="333" y="68" width="5" height="36" rx="1" fill="#d4d4d8" fillOpacity="0.7" />

        {/* Bottom ports: Mini HDMI, USB Data, USB Power */}
        {/* Mini HDMI */}
        <rect x="76" y="142" width="46" height="22" rx="2.5" fill="url(#portMetal)" stroke="#71717a" strokeOpacity="0.45" />
        <text x="99" y="136" textAnchor="middle" fill="#86efac" fillOpacity="0.75" fontSize="6" fontFamily="JetBrains Mono, monospace">
          HDMI
        </text>

        {/* USB Data */}
        <rect x="206" y="146" width="32" height="18" rx="2" fill="url(#portMetal)" stroke="#71717a" strokeOpacity="0.45" />
        <text x="222" y="140" textAnchor="middle" fill="#86efac" fillOpacity="0.75" fontSize="6" fontFamily="JetBrains Mono, monospace">
          USB
        </text>

        {/* USB Power */}
        <rect x="256" y="146" width="32" height="18" rx="2" fill="url(#portMetal)" stroke="#e11d48" strokeOpacity="0.65" />
        <text x="272" y="140" textAnchor="middle" fill="#fda4af" fontSize="6" fontFamily="JetBrains Mono, monospace">
          PWR 5V
        </text>

        {/* Blinking Green ACT LED */}
        <g className="animate-led">
          <circle cx="305" cy="116" r="3.4" fill="#22c55e" />
        </g>
        <text x="305" y="128" textAnchor="middle" fill="#22c55e" fontSize="5.5" fontFamily="JetBrains Mono, monospace">
          ACT
        </text>

        {/* Dimension label */}
        <text x="181" y="172" textAnchor="middle" fill="#52525b" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          65 mm × 30 mm · 11 g · ARM64
        </text>
      </svg>
    </div>
  )
}

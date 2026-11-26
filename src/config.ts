export const GIFT_CONFIG = {
  /** Nombre del cumpleañero (también admite ?nombre=Otro en la URL) */
  friendName: 'Kike',
  age: 31,

  /**
   * Opcional: pon aquí tu teléfono con prefijo internacional sin "+" ni espacios
   * Ejemplo: '34600111222'
   * Si se deja vacío (''), WhatsApp abrirá la app con el mensaje listo para elegir tu chat.
   */
  whatsappPhone: '619760826',

  modules: ['PÁDEL', 'CICLISMO', 'ESCALADA', 'ADICCIÓN A LA IA'],

  humorousNote:
    'Pesa menos que una barrita energética, consume menos que el LED de la tele y cabe en el bolsillo del maillot. Eso sí: tiene 512 MB de RAM, así que no le pidas correr un LLM en local — para eso están las APIs (y tu domingo con resaca).',

  hardwareSpecs: [
    {
      code: 'CPU / PCB',
      label: 'Placa',
      value: 'Raspberry Pi Zero 2 W',
      detail: 'Quad-Core ARM 64-bit · Wi-Fi · Bluetooth 4.2 · 512 MB RAM',
    },
    {
      code: 'CHASSIS',
      label: 'Caja',
      value: 'Carcasa Oficial Zero 2',
      detail: 'Roja y blanca · tapas intercambiables · acceso GPIO',
    },
    {
      code: 'PWR 5V',
      label: 'Energía',
      value: 'Fuente Oficial 5V 2.5A (Blanca)',
      detail: 'Corriente limpia para funcionar 24/7 sin caídas',
    },
    {
      code: 'STORAGE',
      label: 'Memoria',
      value: 'MicroSD Apacer 64 GB',
      detail: 'Lista para flashear Raspberry Pi OS Lite 64-bit',
    },
  ],

  claimMessages: [
    {
      id: 'sobrevivi',
      label: 'Clásico post-fiesta',
      text: 'Sobreviví a la noche, pásame la Raspberry 🍓⚡',
    },
    {
      id: 'ram',
      label: 'Modo resaca',
      text: 'He despertado con 512 MB de RAM en el cerebro. Procede a la entrega de la Raspberry Pi.',
    },
    {
      id: 'cafe',
      label: 'Directo al grano',
      text: 'Café + Raspberry Pi Zero 2 W hoy. Estado: listo para flashear.',
    },
  ],
} as const

export function getDisplayName(): string {
  if (typeof window === 'undefined') return GIFT_CONFIG.friendName
  const params = new URLSearchParams(window.location.search)
  const override = params.get('nombre')?.trim()
  if (override && override.length <= 24) {
    return override
  }
  return GIFT_CONFIG.friendName
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message)
  if (GIFT_CONFIG.whatsappPhone) {
    return `https://wa.me/${GIFT_CONFIG.whatsappPhone}?text=${encoded}`
  }
  return `https://wa.me/?text=${encoded}`
}

export interface ProjectIdea {
  id: string
  index: string
  moduleTag: string
  title: string
  shortDesc: string
  description: string
  ramUsage: string
  setupTime: string
  accent: 'green' | 'raspberry'
  highlights: string[]
  stack: string[]
  prompt: string
}

export const PROJECTS: ProjectIdea[] = [
  {
    id: 'padel-bot',
    index: '01',
    moduleTag: 'MÓDULO: PÁDEL',
    title: 'Bot de Pádel en Telegram',
    shortDesc: 'Caza pistas libres y organiza partidos sin caos en el grupo.',
    description:
      'Un script ligero en Python corriendo 24/7 que vigila pistas libres en tus clubes favoritos o gestiona encuestas de partido, detecta quién se raja a última hora y lleva un mini ranking ELO del grupo.',
    ramUsage: '~35 MB RAM',
    setupTime: '20 min',
    accent: 'green',
    highlights: [
      'Alerta instantánea por Telegram cuando salta pista libre en tu franja horaria.',
      'Comando /partido con botones inline (Voy / Duda / Me rajo) y lista de espera automática.',
      'Mini ranking ELO en SQLite para zanjar discusiones en el tercer tiempo.',
    ],
    stack: ['Python 3', 'Telegram Bot API', 'SQLite', 'systemd'],
    prompt: `Actúa como un ingeniero senior de sistemas Linux y Python especializado en hardware embebido.

Quiero montar un **Bot de Pádel en Telegram** en mi **Raspberry Pi Zero 2 W** (ARM64, 512 MB de RAM) con **Raspberry Pi OS Lite 64-bit** (headless, sin entorno gráfico).

### Requisitos técnicos y restricciones de hardware
- Consumo máximo objetivo: < 50 MB de RAM. NO uses Docker, navegadores headless (Playwright/Selenium) ni modelos locales.
- Usa Python 3 con entorno virtual (\`venv\`), \`python-telegram-bot\` (async), \`httpx\` y \`sqlite3\` (incluido en Python).
- Debe ejecutarse como servicio \`systemd\` con reinicio automático y límite de memoria (\`MemoryMax=120M\`).

### Funcionalidades del bot
1. **Monitor de pistas (configurable):** una tarea periódica cada X minutos que consulta un endpoint JSON o URL configurable de un club (incluye una plantilla limpia fácil de adaptar) y avisa al grupo de Telegram solo cuando detecta huecos nuevos en días/horas configurables (evitando alertas duplicadas).
2. **Organizador de partidos (\`/partido <fecha> <hora> <club>\`):** crea un mensaje interactivo con botones inline ("Juego 🎾", "Reserva ⏳", "Me rajo ❌"), controla el límite de 4 jugadores y avisa cuando falta solo 1 o se completa la pista.
3. **Mini ranking ELO (\`/resultado\` y \`/ranking\`):** guarda resultados de partidos 2vs2 en SQLite y calcula una clasificación divertida del grupo.
4. **Opcional IA vía API:** comando \`/resumen\` que llama a una API externa (Gemini o OpenAI, configurable por \`.env\`) para generar una crónica humorística semanal del grupo.

### Qué necesito que me entregues
1. Pasos exactos por SSH para preparar la Raspberry Pi Zero 2 W desde cero (paquetes apt, \`venv\`, estructura de carpetas).
2. Código completo, modular y bien comentado (\`bot.py\`, \`db.py\`, \`monitor.py\`, \`.env.example\`, \`requirements.txt\`).
3. Archivo de servicio \`systemd\` (\`/etc/systemd/system/padel-bot.service\`) y comandos para activarlo y ver logs con \`journalctl\`.`,
  },
  {
    id: 'bike-coach',
    index: '02',
    moduleTag: 'MÓDULO: CICLISMO',
    title: 'Coach de Bici con IA (Strava)',
    shortDesc: 'Analiza tus rutas de Strava y elige modo Pro o Roast sin piedad.',
    description:
      'Recoge automáticamente cada salida que subes a Strava, cruza desnivel, velocidad media, pulso/vatios y tiempo parado en el bar, se lo envía a una API de IA y te manda la crónica por Telegram.',
    ramUsage: '~40 MB RAM',
    setupTime: '25 min',
    accent: 'raspberry',
    highlights: [
      'Detección automática de nuevas actividades en Strava (polling ligero o webhook).',
      'Selector de personalidad desde Telegram: /modo pro vs /modo roast sin piedad.',
      'Resumen semanal los domingos comparando km, desnivel y tendencia de forma.',
    ],
    stack: ['Python 3', 'Strava API', 'Gemini / OpenAI API', 'Telegram'],
    prompt: `Actúa como un desarrollador senior de Python y sistemas embebidos Linux.

Quiero crear un **Coach de Ciclismo con IA conectado a Strava y Telegram** corriendo 24/7 en mi **Raspberry Pi Zero 2 W** (ARM64, 512 MB de RAM) con **Raspberry Pi OS Lite 64-bit** (headless).

### Restricciones estrictas de hardware
- Máxima ligereza: Python 3 + \`venv\` + \`httpx\` + \`sqlite3\`. Sin Docker, sin bases de datos pesadas y SIN modelos de IA locales (toda la inferencia va por API externa).
- Gestión de tokens OAuth2 de Strava con refresh automático persistido en SQLite o JSON seguro.

### Funcionalidades deseadas
1. **Sincronización automática con Strava:** comprueba cada 15 minutos si hay una actividad nueva de ciclismo (usando \`cron\` o un daemon ligero de \`systemd\` con \`MemoryMax=100M\`), evitando procesar la misma actividad dos veces.
2. **Extracción inteligente de métricas:** distancia, desnivel positivo, velocidad media/máxima, tiempo en movimiento vs tiempo total (para detectar paradas largas en el bar), pulso medio/máximo y vatios si existen.
3. **Análisis con API de IA (Gemini o OpenAI vía \`.env\`):**
   - **Modo Motivador / Pro:** feedback técnico breve, recuperación sugerida y objetivo para la próxima salida.
   - **Modo Roast sin piedad:** crítica sarcástica pero ingeniosa con los datos reales de la ruta.
4. **Control por Telegram:** comando \`/modo pro\` o \`/modo roast\`, y \`/semana\` para pedir un resumen de los últimos 7 días.

### Qué necesito que me entregues
1. Guía paso a paso para crear la app de Strava, conseguir el primer \`refresh_token\` y configurar el bot de Telegram.
2. Comandos exactos por SSH para instalar todo en Raspberry Pi OS Lite 64-bit.
3. Código completo listo para ejecutar (\`main.py\`, \`strava_client.py\`, \`ai_coach.py\`, \`.env.example\`, \`requirements.txt\`).
4. Configuración de \`systemd\` con logs limpios y recomendación de \`swap\`/optimización para la Zero 2 W.`,
  },
  {
    id: 'home-server',
    index: '03',
    moduleTag: 'MÓDULO: HOGAR + IA',
    title: 'Servidor 24/7: Pi-hole + Bot de Voz',
    shortDesc: 'Adiós anuncios en todo el Wi-Fi + asistente personal de notas por voz.',
    description:
      'Convierte la Zero 2 W en el cerebro silencioso de tu casa: bloquea publicidad y trackers en todos tus dispositivos (móvil, tele, portátil) con Pi-hole, y además atiende un bot privado de Telegram al que le sueltas notas de voz y te devuelve tareas y recordatorios.',
    ramUsage: '~145 MB RAM',
    setupTime: '30 min',
    accent: 'green',
    highlights: [
      'Bloqueo DNS de anuncios y telemetría para toda la casa sin instalar nada en cada aparato.',
      'Mandas un audio a Telegram caminando y la IA lo transcribe, resume y agenda avisos.',
      'Monitor de estado (/status) con temperatura de CPU, RAM libre y porcentaje de anuncios bloqueados.',
    ],
    stack: ['Pi-hole', 'Python 3', 'Whisper / Gemini API', 'Telegram'],
    prompt: `Actúa como administrador de sistemas Linux y desarrollador Python experto en Raspberry Pi de bajos recursos.

Quiero configurar mi **Raspberry Pi Zero 2 W** (512 MB RAM, ARM64) con **Raspberry Pi OS Lite 64-bit** como **servidor doméstico 24/7** que combine dos cosas sin ahogar la memoria:
1. **Pi-hole** como bloqueador de anuncios DNS para toda mi red Wi-Fi (con IP estática y optimización para cuidar la MicroSD de 64 GB).
2. **Un Bot personal de IA en Telegram** (solo accesible para mi \`TELEGRAM_USER_ID\`) que reciba notas de voz (\`.ogg\`) o texto, use una API de IA externa (Gemini API con soporte nativo de audio, o OpenAI Whisper + GPT) para:
   - Transcribir y resumir la idea en viñetas claras.
   - Detectar si incluye un recordatorio con fecha/hora y programarlo automáticamente en SQLite para avisarme por Telegram cuando toque.
   - Responder a \`/status\` mostrando temperatura de la Pi, RAM usada y estadísticas rápidas de Pi-hole.

### Restricciones importantes
- La Pi Zero 2 W solo tiene 512 MB de RAM: NO uses Docker ni transcripción local con Whisper.
- Incluye optimizaciones para la MicroSD (por ejemplo \`log2ram\` o configuración prudente de logs de Pi-hole).
- El bot debe correr como servicio \`systemd\` con \`MemoryMax=100M\`.

### Qué necesito que me entregues
1. Checklist inicial de Raspberry Pi Imager (headless Wi-Fi + SSH) e IP estática.
2. Comandos exactos para instalar y afinar Pi-hole en la Zero 2 W sin saturar RAM.
3. Código completo en Python del bot de notas de voz y recordatorios (\`bot.py\`, \`reminders.py\`, \`.env.example\`, \`requirements.txt\`).
4. Unidad \`systemd\` y pasos para verificar que ambos servicios conviven holgadamente en los 512 MB de RAM.`,
  },
  {
    id: 'led-music-sync',
    index: '04',
    moduleTag: 'MÓDULO: SALÓN / DOMÓTICA',
    title: 'LEDs del Salón al Ritmo de la Música',
    shortDesc: 'Sincroniza tiras LED con el beat de la música + ambientes creados con IA.',
    description:
      'Convierte la Zero 2 W en el controlador de luces de tu salón: capta el ritmo de la música en tiempo real (por micro USB o audio en red) para animar tiras LED, e incluye un mini panel móvil donde le pides ambientes a la IA ("modo cena chill", "after de pádel", "rave neón") y genera la paleta al instante.',
    ramUsage: '~45 MB RAM',
    setupTime: '30 min',
    accent: 'raspberry',
    highlights: [
      'Análisis de frecuencias (graves/medios/agudos) en tiempo real para que los LEDs pulsen con el beat.',
      'Compatible con tiras WS2812B directas al GPIO o tiras Wi-Fi del salón (WLED / Govee / Hue en red local).',
      'Panel web ligero en el móvil + botón IA: escribe cualquier "mood" y genera colores, brillo y efecto.',
    ],
    stack: ['Python 3', 'FFT Audio', 'WS2812B / WLED', 'Web UI + IA API'],
    prompt: `Actúa como ingeniero de sistemas embebidos Linux y desarrollador Python experto en domótica y procesamiento de audio ligero.

Quiero montar un **Controlador de Tiras LED del Salón al Ritmo de la Música con modos generados por IA** en mi **Raspberry Pi Zero 2 W** (ARM64, 512 MB de RAM) con **Raspberry Pi OS Lite 64-bit** (headless, sin escritorio).

### Restricciones de hardware
- Máximo rendimiento en 512 MB de RAM: Python 3 + \`venv\` + \`numpy\` (para FFT ligera) + \`Flask\` o \`FastAPI\` minimalista. Sin Docker y sin modelos de IA locales.
- Debe correr como servicio \`systemd\` con arranque automático (\`MemoryMax=150M\`).

### Opciones de hardware LED (soporta ambas de forma limpia en configuración)
1. **Modo directo GPIO:** tira LED direccionable WS2812B / NeoPixel conectada al pin GPIO 18 (usando \`rpi_ws281x\`, recuerda incluir advertencia de alimentación externa de 5V y masa común).
2. **Modo Wi-Fi (sin soldar nada):** envío de paquetes UDP en tiempo real a tiras/luces Wi-Fi compatibles con **WLED** (protocolo DRGB/WARLS) o API local (Govee LAN / Hue) configurando solo la IP en \`.env\`.

### Funcionalidades
1. **Reactividad musical en tiempo real (30-60 FPS):** captura audio desde un mini micrófono USB (ALSA / \`sounddevice\` o \`pyaudio\`), separa graves (bombo/beat), medios y agudos mediante FFT y aplica efectos suaves configurables (Pulso de graves, Espectro arcoíris, Fuego ambiental, Estrobo suave).
2. **Panel web mobile-first en la red local (\`http://raspberrypi.local:8080\`):** encender/apagar, brillo, sensibilidad al micrófono, selector de efecto y selector de color.
3. **Generador de "Moods" con IA (API externa Gemini/OpenAI vía \`.env\`):** un campo de texto donde escribo algo como *"tarde de lluvia y café"*, *"previa con amigos"* o *"cine oscuro cálido"* y la IA devuelve un JSON estricto con paleta RGB (3 colores), velocidad, brillo y modo de reacción musical que se aplica al instante a los LEDs.

### Qué necesito que me entregues
1. Esquema rápido de conexión (para modo GPIO WS2812B y alternativa sin cables vía WLED/LAN) y paquetes \`apt\` necesarios en Raspberry Pi OS Lite 64-bit.
2. Código completo, limpio y modular (\`app.py\`, \`audio_fft.py\`, \`led_driver.py\`, \`ai_mood.py\`, \`templates/index.html\`, \`.env.example\`, \`requirements.txt\`).
3. Archivo de servicio \`systemd\` (\`/etc/systemd/system/led-music.service\`) con permisos de audio/GPIO y comandos para probar y ver logs.`,
  },
]

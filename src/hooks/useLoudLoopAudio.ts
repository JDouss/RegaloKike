import { useCallback, useEffect, useRef, useState } from 'react'

type WindowWithWebkitAudio = Window & {
  webkitAudioContext?: typeof AudioContext
}

export function useLoudLoopAudio(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const gainNodeRef = useRef<GainNode | null>(null)
  const graphConnectedRef = useRef(false)
  const mutedRef = useRef(false)
  const startedRef = useRef(false)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  const ensureAudioElement = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(src)
      audio.loop = true
      audio.preload = 'auto'
      audio.volume = 1
      audio.crossOrigin = 'anonymous'
      audio.setAttribute('playsinline', 'true')
      audioRef.current = audio
    }
    return audioRef.current
  }, [src])

  const connectBoostGraph = useCallback((audio: HTMLAudioElement) => {
    if (graphConnectedRef.current) {
      if (audioCtxRef.current?.state === 'suspended') {
        void audioCtxRef.current.resume()
      }
      return
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as WindowWithWebkitAudio).webkitAudioContext
      if (!AudioCtx) return

      const ctx = new AudioCtx()
      const source = ctx.createMediaElementSource(audio)
      const gain = ctx.createGain()
      const compressor = ctx.createDynamicsCompressor()

      // Boost perceived volume as loud as cleanly possible with a limiter
      gain.gain.value = mutedRef.current ? 0 : 3.2
      compressor.threshold.value = -8
      compressor.knee.value = 6
      compressor.ratio.value = 12
      compressor.attack.value = 0.002
      compressor.release.value = 0.1

      source.connect(gain)
      gain.connect(compressor)
      compressor.connect(ctx.destination)

      audioCtxRef.current = ctx
      gainNodeRef.current = gain
      graphConnectedRef.current = true

      if (ctx.state === 'suspended') {
        void ctx.resume()
      }
    } catch {
      // Fallback to native <audio volume=1>
    }
  }, [])

  const startAudio = useCallback(() => {
    const audio = ensureAudioElement()
    connectBoostGraph(audio)

    audio.loop = true
    audio.volume = 1
    audio.muted = mutedRef.current

    if (audioCtxRef.current?.state === 'suspended') {
      void audioCtxRef.current.resume()
    }

    const playPromise = audio.play()
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          startedRef.current = true
          setIsPlaying(true)
        })
        .catch(() => {
          // Autoplay blocked until next user gesture
        })
    }
  }, [connectBoostGraph, ensureAudioElement])

  const toggleMute = useCallback(() => {
    const nextMuted = !mutedRef.current
    mutedRef.current = nextMuted
    setIsMuted(nextMuted)

    if (audioRef.current) {
      audioRef.current.muted = nextMuted
    }
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = nextMuted ? 0 : 3.2
    }
    if (!nextMuted) {
      startAudio()
    }
  }, [startAudio])

  useEffect(() => {
    const audio = ensureAudioElement()

    // Try immediate autoplay on page open
    const attemptImmediate = () => {
      audio.loop = true
      audio.volume = 1
      audio
        .play()
        .then(() => {
          startedRef.current = true
          setIsPlaying(true)
          connectBoostGraph(audio)
        })
        .catch(() => {
          // Mobile browsers require a first touch/click gesture
        })
    }

    attemptImmediate()

    // Unlock on the very first touch, click, or keypress anywhere
    const handleFirstGesture = () => {
      if (startedRef.current || mutedRef.current) return
      startAudio()
    }

    const events: Array<keyof WindowEventMap> = [
      'pointerdown',
      'touchstart',
      'click',
      'keydown',
    ]

    events.forEach((evt) =>
      window.addEventListener(evt, handleFirstGesture, { capture: true }),
    )

    return () => {
      events.forEach((evt) =>
        window.removeEventListener(evt, handleFirstGesture, { capture: true }),
      )
      if (audioRef.current) {
        audioRef.current.pause()
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close()
      }
    }
  }, [connectBoostGraph, ensureAudioElement, startAudio])

  return { isPlaying, isMuted, startAudio, toggleMute }
}

import { useCallback, useEffect, useRef, useState } from 'react'

export function useLoudLoopAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const userMutedRef = useRef(false)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  const startAudio = useCallback(() => {
    const audio = audioRef.current
    if (!audio || userMutedRef.current) return

    audio.loop = true
    audio.volume = 1
    audio.muted = false

    const playPromise = audio.play()
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true)
        })
        .catch(() => {
          // Waiting for a valid user activation gesture
        })
    }
  }, [])

  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    const nextMuted = !userMutedRef.current
    userMutedRef.current = nextMuted
    setIsMuted(nextMuted)

    if (!audio) return

    if (nextMuted) {
      audio.muted = true
      audio.pause()
    } else {
      audio.muted = false
      audio.volume = 1
      audio.loop = true
      void audio.play().catch(() => {})
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onPlay = () => setIsPlaying(true)
    const onPause = () => {
      if (!userMutedRef.current) {
        setIsPlaying(false)
      }
    }

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)

    // Attempt immediate autoplay on load
    audio.volume = 1
    audio.loop = true
    void audio.play().catch(() => {})

    // Unlock on the first valid user gesture anywhere on the page
    const handleGesture = () => {
      if (userMutedRef.current) return
      if (!audio.paused) return
      startAudio()
    }

    const events: Array<keyof WindowEventMap> = [
      'click',
      'touchend',
      'pointerup',
      'keydown',
    ]

    events.forEach((evt) =>
      window.addEventListener(evt, handleGesture, { capture: true }),
    )

    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      events.forEach((evt) =>
        window.removeEventListener(evt, handleGesture, { capture: true }),
      )
      audio.pause()
    }
  }, [startAudio])

  return { audioRef, isPlaying, isMuted, startAudio, toggleMute }
}

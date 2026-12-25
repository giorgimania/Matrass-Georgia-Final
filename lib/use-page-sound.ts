"use client"

import { useCallback, useEffect, useRef } from "react"

/** Plays the page-turn recording. Loaded up front so it starts together with the page. */
export function usePageSound() {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio("/sounds/page-turn.mp3")
    audio.preload = "auto"
    audio.volume = 0.7
    audioRef.current = audio
  }, [])

  return useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    // a browser that blocks sound should still turn the page
    audio.play().catch(() => {})
  }, [])
}

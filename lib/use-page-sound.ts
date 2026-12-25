"use client"

import { useCallback, useEffect, useRef } from "react"

/** Plays the page-turn recording. Loaded up front so it starts together with the page. */
export function usePageSound() {
  // several copies, so fast page turns overlap instead of cutting each other off
  const poolRef = useRef<HTMLAudioElement[]>([])

  useEffect(() => {
    poolRef.current = Array.from({ length: 4 }, () => {
      const audio = new Audio("/sounds/page-turn.mp3")
      audio.preload = "auto"
      audio.volume = 0.7
      return audio
    })
  }, [])

  return useCallback(() => {
    const audio = poolRef.current.shift()
    if (!audio) return
    poolRef.current.push(audio)
    audio.currentTime = 0
    // a browser that blocks sound should still turn the page
    audio.play().catch(() => {})
  }, [])
}

"use client"

import { useCallback, useRef } from "react"

const SECONDS = 1

/**
 * Draws the sound of a sheet of paper being turned: a soft swish that rises and falls,
 * hundreds of tiny crackles on top of it, and a light pat when the sheet lands.
 * Timed to the page turn in turning-page.tsx.
 */
export function paperTurnSamples(rate: number) {
  const out = new Float32Array(Math.floor(rate * SECONDS))
  const noise = () => Math.random() * 2 - 1
  const bump = (t: number, centre: number, width: number) => Math.exp(-(((t - centre) / width) ** 2))

  // crackle: many short grains, mostly quiet, a few louder ones, denser while the paper bends most
  const crackle = new Float32Array(out.length)
  for (let g = 0; g < 900; g++) {
    const t = Math.random() * 0.85
    if (Math.random() > 0.9 * bump(t, 0.2, 0.13) + 0.6 * bump(t, 0.55, 0.2)) continue
    const level = 0.12 + 0.5 * Math.random() ** 5
    const length = rate * (0.002 + 0.007 * Math.random())
    const start = Math.floor(t * rate)
    for (let i = 0; i < length && start + i < out.length; i++) {
      crackle[start + i] += noise() * level * Math.sin((Math.PI * i) / length) ** 2
    }
  }

  const mellow = 1 - Math.exp((-2 * Math.PI * 3800) / rate)
  let low = 0, band = 0, hp = 0, prev = 0, soft = 0, softer = 0, thud = 0, flutter = 0
  for (let i = 0; i < out.length; i++) {
    const t = i / rate
    // slow random wobble keeps the swish from sounding like steady wind
    flutter += (noise() - flutter) * (150 / rate)
    const air = (0.55 * bump(t, 0.2, 0.11) + bump(t, 0.5, 0.17)) * Math.max(0, 1 + 14 * flutter)
    // swish: noise through a wide filter whose pitch follows the speed of the sheet
    const f = 2 * Math.sin((Math.PI * (1100 + 2300 * bump(t, 0.45, 0.25))) / rate)
    low += f * band
    band += f * (noise() - low - 1.3 * band)
    // take the rumble and the sharp hiss out of the crackle
    hp = 0.9 * (hp + crackle[i] - prev)
    prev = crackle[i]
    soft += (hp - soft) * mellow
    softer += (soft - softer) * mellow
    // the sheet settling on the pile
    thud += (noise() - thud) * (2 * Math.PI * 600) / rate
    const land = t < 0.78 ? bump(t, 0.78, 0.025) : bump(t, 0.78, 0.07)
    out[i] = 0.3 * band * air + 2 * softer + 0.55 * thud * land
  }

  let peak = 0
  for (const v of out) peak = Math.max(peak, Math.abs(v))
  const fade = rate * 0.03
  return out.map((v, i) => (v / peak) * Math.min(1, i / fade, (out.length - 1 - i) / fade))
}

export function usePageSound() {
  const ctxRef = useRef<AudioContext | null>(null)
  const bufferRef = useRef<AudioBuffer | null>(null)

  return useCallback(() => {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AC) return

    const ctx = (ctxRef.current ??= new AC())
    if (ctx.state === "suspended") ctx.resume()

    if (!bufferRef.current) {
      const samples = paperTurnSamples(ctx.sampleRate)
      bufferRef.current = ctx.createBuffer(1, samples.length, ctx.sampleRate)
      bufferRef.current.copyToChannel(samples, 0)
    }

    const source = ctx.createBufferSource()
    source.buffer = bufferRef.current
    // no two page turns sound exactly alike
    source.playbackRate.value = 0.94 + Math.random() * 0.12
    const gain = ctx.createGain()
    gain.gain.value = 0.4
    source.connect(gain).connect(ctx.destination)
    source.start()
  }, [])
}

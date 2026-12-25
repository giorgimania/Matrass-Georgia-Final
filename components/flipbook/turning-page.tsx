"use client"

import { animate } from "framer-motion"
import { useEffect, useLayoutEffect, useRef } from "react"

const DURATION = 0.7

// Angle (0 = flat on the right, 180 = flat on the left) of the paper at `s` (0 = spine, 1 = free edge).
// The free edge lifts first and lands last, which is what makes the sheet bend.
export function paperAngle(s: number, t: number) {
  const lead = 0.3 * (s - 0.5) * Math.sin(2 * Math.PI * t)
  // a slight S-curve, so the sheet is not a stiff board when it stands upright
  const wave = 0.07 * Math.sin(2 * Math.PI * s) * Math.sin(Math.PI * t) ** 2
  const local = Math.min(1, Math.max(0, t + lead + wave))
  return 90 * (1 - Math.cos(Math.PI * local))
}

function dark(s: number, t: number) {
  return `rgb(0 0 0 / ${0.32 * (1 - Math.abs(Math.cos((paperAngle(s, t) * Math.PI) / 180)))})`
}

/**
 * One sheet of paper hinged on its left side, cut into vertical strips that each turn a little more
 * than the one before. "prev" is the same movement played backwards, and changing `dir` halfway turns
 * the sheet around. Sheets must sit together in one <PageStack>, which sorts them by depth.
 */
export function TurningPage({
  dir,
  order,
  strips,
  front,
  back,
  frontOffset = 0,
  onDone,
}: {
  dir: "next" | "prev"
  /** place of the sheet in the book */
  order: number
  strips: number
  front: React.ReactNode
  back: React.ReactNode
  /** moves the front up, for a phone page that was scrolled when it was turned */
  frontOffset?: number
  onDone: () => void
}) {
  const root = useRef<HTMLDivElement>(null)
  const progress = useRef(dir === "next" ? 0 : 1)
  const done = useRef(onDone)
  useEffect(() => {
    done.current = onDone
  })

  // layout effect: the first frame must already be in position
  useLayoutEffect(() => {
    const el = root.current!
    const hinges = [...el.querySelectorAll<HTMLElement>("[data-strip]")]
    const shades = hinges.map((h) => h.querySelectorAll<HTMLElement>(":scope > div > [data-shade]"))
    const cast = el.querySelectorAll<HTMLElement>("[data-cast]")

    const draw = (t: number) => {
      progress.current = t
      let before = 0
      hinges.forEach((hinge, i) => {
        const angle = paperAngle(i / (strips - 1), t)
        // a hair of depth keeps sheets that lie flat on each other in book order
        const depth = i ? "" : `translateZ(${0.3 * order * (t - 0.5)}px) `
        hinge.style.transform = `${depth}rotateY(${before - angle}deg)`
        before = angle
        // shade runs smoothly from one side of the strip to the other, so the strips do not show
        const from = dark((i - 0.5) / (strips - 1), t)
        const to = dark((i + 0.5) / (strips - 1), t)
        shades[i][0].style.background = `linear-gradient(to right, ${from}, ${to})`
        shades[i][1].style.background = `linear-gradient(to left, ${from}, ${to})`
      })
      const lift = Math.sin(Math.PI * t)
      cast[0].style.opacity = String(lift * (1 - t) * 1.6)
      cast[1].style.opacity = String(lift * t * 1.6)
    }

    const end = dir === "next" ? 1 : 0
    draw(progress.current)
    const run = animate(progress.current, end, {
      duration: DURATION * Math.abs(end - progress.current),
      ease: [0.35, 0.1, 0.5, 0.95],
      onUpdate: draw,
      onComplete: () => done.current(),
    })
    return () => run.stop()
  }, [dir, order, strips])

  // faces are 1px wider than their strip so no gaps show between strips
  const w = "(100% - 1px)"
  const face = "absolute inset-y-0 left-0 -right-px overflow-hidden [backface-visibility:hidden]"
  const shade = <div data-shade className="absolute inset-0" />

  let sheet: React.ReactNode = null
  for (let i = strips - 1; i >= 0; i--) {
    sheet = (
      <div
        data-strip
        className="absolute inset-y-0 origin-left will-change-transform [transform-style:preserve-3d]"
        style={{ left: i ? "100%" : 0, width: i ? "100%" : `${100 / strips}%` }}
      >
        <div className={face}>
          <div className="absolute h-full" style={{ width: `calc(${w} * ${strips})`, left: `calc(${w} * ${-i})`, top: frontOffset }}>
            {front}
          </div>
          {shade}
        </div>
        <div className={face} style={{ transform: "rotateY(180deg)" }}>
          <div className="absolute h-full" style={{ width: `calc(${w} * ${strips})`, left: `calc(${w} * ${i + 1 - strips} + 1px)` }}>
            {back}
          </div>
          {shade}
        </div>
        {sheet}
      </div>
    )
  }

  return (
    <div ref={root} className="absolute inset-0 [transform-style:preserve-3d]">
      {/* shadow the lifted sheet throws on the resting pages; kept 3px below every sheet */}
      <div data-cast className="absolute inset-0 bg-gradient-to-r from-black/35 to-transparent opacity-0 [transform:translateZ(-3px)]" />
      <div data-cast className="absolute inset-y-0 right-full w-full bg-gradient-to-l from-black/35 to-transparent opacity-0 [transform:translateZ(-3px)]" />
      {sheet}
    </div>
  )
}

/** Holds all the sheets in the air. Fills its (relative) parent, with the spine on the left. */
export function PageStack({ children }: { children: React.ReactNode }) {
  return (
    <div
      inert
      aria-hidden
      className="pointer-events-none absolute inset-0 z-10 [transform-style:preserve-3d]"
      style={{ perspective: 2600, perspectiveOrigin: "0% 50%" }}
    >
      {children}
    </div>
  )
}

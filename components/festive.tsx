"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { useFestive } from "@/lib/festive"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const rand = (min: number, max: number) => min + Math.random() * (max - min)

// White would vanish on the off-white pages, so the snow is lavender.
function makeFlake(w: number, h: number, phone: boolean) {
  const size = Math.random() // bigger flakes fall faster and look closer
  const r = phone ? 4 + size * 3 : 5 + size * 4
  // six arms; from 6px up each arm also gets a small V
  const path = new Path2D()
  for (let arm = 0; arm < 6; arm++) {
    const a = (arm * Math.PI) / 3
    path.moveTo(0, 0)
    path.lineTo(Math.cos(a) * r, Math.sin(a) * r)
    if (r < 6) continue
    const x = Math.cos(a) * r * 0.6
    const y = Math.sin(a) * r * 0.6
    for (const side of [-1, 1]) {
      const v = a + (side * Math.PI) / 4
      path.moveTo(x, y)
      path.lineTo(x + Math.cos(v) * r * 0.3, y + Math.sin(v) * r * 0.3)
    }
  }
  return {
    path,
    x: rand(0, w),
    y: rand(0, h),
    speed: phone ? 18 + size * 17 : 20 + size * 25,
    line: phone ? 1.1 + size * 0.3 : 1.2 + size * 0.4,
    alpha: phone ? 0.4 + size * 0.3 : 0.45 + size * 0.35,
    color: Math.random() < 0.7 ? "#B565E0" : "#C98BEA",
    spin: ((Math.random() < 0.5 ? -1 : 1) * rand(8, 20) * Math.PI) / 180,
    sway: rand(5, 9),
    phase: rand(0, Math.PI * 2),
  }
}

function SnowCanvas({ behind }: { behind?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)")

    let w = 0
    let h = 0
    let flakes: ReturnType<typeof makeFlake>[] = []
    const resize = () => {
      const phone = window.innerWidth < 768
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const widthChanged = canvas.clientWidth !== w
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.scale(dpr, dpr)
      ctx.lineCap = "round"
      // a phone's address bar sliding away changes only the height: keep the same snow then
      if (widthChanged) {
        const count = Math.round((phone ? 18 : 45) / (behind ? 2 : 1))
        flakes = Array.from({ length: count }, () => makeFlake(w, h, phone))
      }
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)

    let raf = 0
    let last = 0
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)
      if (now - last < 30) return // about 30 frames a second is enough, and leaves room for the 3D bed
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      ctx.clearRect(0, 0, w, h)
      if (still.matches) return
      for (const f of flakes) {
        f.y += f.speed * dt
        if (f.y > h + 12) {
          f.y = -12
          f.x = rand(0, w)
        }
        ctx.globalAlpha = f.alpha
        ctx.strokeStyle = f.color
        ctx.lineWidth = f.line
        ctx.save()
        ctx.translate(f.x + Math.sin((now / 1000 / f.sway) * Math.PI * 2 + f.phase) * 12, f.y)
        ctx.rotate((now / 1000) * f.spin + f.phase)
        ctx.stroke(f.path)
        ctx.restore()
      }
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [behind])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none fixed inset-0 h-full w-full", behind ? "z-0" : "z-30")}
    />
  )
}

/**
 * Falls in front of section backgrounds (z-30) but behind content marked `relative z-[31]`, so it never looks like
 * spots on a mattress. The catalog has its own snow behind the book.
 */
export function Snow() {
  const pathname = usePathname()
  return useFestive() && pathname !== "/products" && pathname !== "/admin" ? <SnowCanvas /> : null
}

export function SnowBehind() {
  return useFestive() ? <SnowCanvas behind /> : null
}

export function Greeting() {
  const { lang, tr } = useLang()
  if (!useFestive()) return null
  return (
    <p
      className={cn(
        "mb-5 flex w-fit items-center gap-2 rounded-full border border-purple-light bg-white px-4 py-1.5 text-sm text-text-dark",
        lang === "ge" && "font-georgian",
      )}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 text-purple" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M8 1.5v13M2.4 4.75l11.2 6.5M13.6 4.75l-11.2 6.5" />
      </svg>
      {tr("festive.greeting")}
    </p>
  )
}

/** Needs a relative parent; hangs from its bottom edge. */
export function FairyLights() {
  const pathname = usePathname()
  if (!useFestive() || pathname === "/products") return null
  const bulbs = ["#BB00FF", "#FF9060", "#DDB8F5"]
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full hidden h-4 overflow-hidden md:flex">
      {/* 19 x 210px covers a 4K screen */}
      {Array.from({ length: 19 }, (_, i) => (
        <svg key={i} width="210" height="16" viewBox="0 0 210 16" className="shrink-0">
          <path d="M0 0Q35 16 70 0Q105 16 140 0Q175 16 210 0" fill="none" stroke="#DDB8F5" strokeWidth="1" />
          {bulbs.map((color, b) => (
            <circle
              key={color}
              cx={35 + b * 70}
              cy="10.5"
              r="2.5"
              fill={color}
              className="animate-pulse motion-reduce:animate-none"
              style={{ animationDuration: "4s", animationDelay: `${((i + b) % 4) * -1}s` }}
            />
          ))}
        </svg>
      ))}
    </div>
  )
}

/** Snow lying on the top edge of the footer. Needs a relative parent. */
export function SnowCap() {
  if (!useFestive()) return null
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 24"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 -top-px h-4 w-full fill-white md:h-6"
    >
      <path d="M0 0H1200V13C1160 22 1120 23 1070 15S980 8 930 16S830 24 770 17S690 8 640 13S540 24 480 19S400 7 340 12S240 23 180 18S70 9 0 17Z" />
    </svg>
  )
}

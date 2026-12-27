"use client"

import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react"
import { profile } from "@/lib/content"
import { forces, sag, SPAN } from "@/lib/beam"

const START = 0.64
const MIN = 0.06
const MAX = 0.94
const HEIGHT = 190
const BEAM = 14 // y of the beam's top edge
const POINTS = 48

const clamp = (value: number) => Math.min(MAX, Math.max(MIN, value))
const words = [profile.firstName, profile.lastName]

/** The page title, standing on a beam. Drag the hanging load and the letters ride the bend. */
export function NameBeam() {
  const box = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const beam = useRef<SVGPathElement>(null)
  const load = useRef<SVGGElement>(null)
  const support = useRef<SVGGElement>(null)
  const left = useRef<SVGTextElement>(null)
  const right = useRef<SVGTextElement>(null)
  const moment = useRef<HTMLSpanElement>(null)
  /** Where the load should be, and whether the visitor has taken over from the slow drift. */
  const target = useRef({ at: START, held: false, dragging: false })
  const wake = useRef(() => {})

  useEffect(() => {
    const letters = [...box.current!.querySelectorAll<HTMLElement>("[data-letter]")]
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let width = 0
    let centres: number[] = []
    let deepest = 0
    let frame = 0
    let last = 0
    let visible = true
    let clock = 0
    const now = { at: START, speed: 0, bend: 0, bounce: 0 }

    const measure = () => {
      width = box.current!.clientWidth
      deepest = Math.min(64, width * 0.068)
      const origin = box.current!.getBoundingClientRect().left
      letters.forEach((letter) => (letter.style.transform = ""))
      centres = letters.map((letter) => {
        const rect = letter.getBoundingClientRect()
        return (rect.left - origin + rect.width / 2 - 14) / (width - 28)
      })
      svg.current!.setAttribute("viewBox", `0 0 ${width} ${HEIGHT}`)
      support.current!.setAttribute("transform", `translate(${width - 14} 0)`)
      right.current!.setAttribute("x", String(width))
    }

    const draw = () => {
      const drop = (x: number) => sag(x, now.at) * deepest * now.bend
      letters.forEach((letter, index) => {
        const x = centres[index]
        const slope = Math.atan2(drop(x + 0.005) - drop(x - 0.005), 0.01 * (width - 28))
        letter.style.transform = `translateY(${drop(x).toFixed(2)}px) rotate(${slope.toFixed(4)}rad)`
      })
      const inner = width - 28
      const line = Array.from({ length: POINTS + 1 }, (_, i) => {
        const x = i / POINTS
        return `${(14 + x * inner).toFixed(1)} ${(BEAM + drop(x)).toFixed(2)}`
      })
      beam.current!.setAttribute("d", `M${line.join("L")}`)
      load.current!.setAttribute("transform", `translate(${(14 + now.at * inner).toFixed(1)} ${(BEAM + drop(now.at)).toFixed(2)})`)
      const result = forces(now.at)
      left.current!.textContent = `${result.left.toFixed(1)} kN`
      right.current!.textContent = `${result.right.toFixed(1)} kN`
      moment.current!.textContent = `${result.moment.toFixed(1)} kNm`
      const metres = (now.at * SPAN).toFixed(1)
      load.current!.setAttribute("aria-valuenow", metres)
      load.current!.setAttribute("aria-valuetext", `${metres} metres from the left, largest moment ${result.moment.toFixed(1)} kilonewton metres`)
    }

    const tick = (time: number) => {
      frame = 0
      const step = Math.min(0.032, (time - (last || time)) / 1000)
      last = time
      if (reduced.matches) {
        Object.assign(now, { at: target.current.at, speed: 0, bend: 1, bounce: 0 })
        draw()
        return
      }
      if (!target.current.held) {
        clock += step
        target.current.at = 0.5 + 0.3 * Math.sin(clock * 0.45 + 0.49)
      }
      const before = now.at
      now.speed += (150 * (target.current.at - now.at) - 19 * now.speed) * step
      now.at = clamp(now.at + now.speed * step)
      // Moving the load shakes the beam a little, and it settles.
      now.bounce += (190 * (1 - now.bend) - 7 * now.bounce) * step + Math.abs(now.at - before) * 5
      now.bend += now.bounce * step
      draw()
      const resting = target.current.held && Math.abs(now.speed) + Math.abs(now.bounce) + Math.abs(1 - now.bend) + Math.abs(target.current.at - now.at) < 0.004
      if (visible && !resting) frame = requestAnimationFrame(tick)
      else last = 0
    }

    wake.current = () => {
      if (!frame && visible) frame = requestAnimationFrame(tick)
    }
    const refresh = () => {
      measure()
      draw()
      wake.current()
    }

    const resize = new ResizeObserver(refresh)
    resize.observe(box.current!)
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      wake.current()
    })
    watch.observe(box.current!)
    document.fonts.ready.then(refresh)
    reduced.addEventListener("change", refresh)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      watch.disconnect()
      reduced.removeEventListener("change", refresh)
      wake.current = () => {}
    }
  }, [])

  const moveTo = (at: number) => {
    target.current.at = clamp(at)
    target.current.held = true
    wake.current()
  }
  const follow = (event: PointerEvent) => {
    const rect = svg.current!.getBoundingClientRect()
    moveTo((event.clientX - rect.left - 14) / (rect.width - 28))
  }
  const onKeyDown = (event: KeyboardEvent) => {
    const { at } = target.current
    const next = { ArrowLeft: at - 0.05, ArrowDown: at - 0.05, ArrowRight: at + 0.05, ArrowUp: at + 0.05, Home: MIN, End: MAX }[event.key]
    if (next === undefined) return
    event.preventDefault()
    moveTo(next)
  }

  return (
    <div ref={box} className="@container relative">
      <h1
        aria-label={profile.name}
        className="flex flex-col whitespace-nowrap text-[18cqw] font-bold leading-[0.95] tracking-[-0.045em] sm:flex-row sm:justify-between sm:text-[10.8cqw]"
      >
        {words.map((word, index) => (
          <span key={word} aria-hidden="true" className={index ? "text-brand" : undefined}>
            {[...word].map((letter, i) => (
              <span key={i} data-letter className="inline-block origin-bottom will-change-transform">
                {letter}
              </span>
            ))}
          </span>
        ))}
      </h1>

      <svg ref={svg} viewBox={`0 0 1150 ${HEIGHT}`} height={HEIGHT} className="block w-full overflow-visible">
        <g className="fill-none stroke-ink-2" strokeWidth="2" strokeLinejoin="round">
          <path d="M14 20 L2 42 H26 Z" />
          <g ref={support} transform="translate(1136 0)">
            <path d="M0 20 L-12 42 H12 Z" />
          </g>
        </g>
        <g className="fill-ink-2 text-[15px] tabular-nums" aria-hidden="true">
          <text ref={left} x="0" y="66" />
          <text ref={right} x="1150" y="66" textAnchor="end" />
        </g>
        <path ref={beam} d={`M14 ${BEAM}H1136`} className="fill-none stroke-ink" strokeWidth="7" strokeLinecap="round" />
        <g
          ref={load}
          role="slider"
          tabIndex={0}
          aria-label="Load on the beam"
          aria-valuemin={Number((MIN * SPAN).toFixed(1))}
          aria-valuemax={Number((MAX * SPAN).toFixed(1))}
          aria-valuenow={Number((START * SPAN).toFixed(1))}
          transform={`translate(732 ${BEAM})`}
          className="group cursor-grab touch-none outline-none active:cursor-grabbing"
          onKeyDown={onKeyDown}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            target.current.dragging = true
            follow(event)
          }}
          onPointerMove={(event) => target.current.dragging && follow(event)}
          onPointerUp={() => (target.current.dragging = false)}
          onPointerCancel={() => (target.current.dragging = false)}
        >
          <rect x="-50" y="-8" width="100" height="130" fill="transparent" />
          <path d="M0 4V46" className="stroke-signal" strokeWidth="3" />
          <rect x="-38" y="46" width="76" height="50" rx="6" className="fill-crimson stroke-transparent group-focus-visible:stroke-ink" strokeWidth="3" />
          <text y="77" textAnchor="middle" className="select-none fill-white text-[17px] font-semibold">
            40 kN
          </text>
        </g>
      </svg>

      <p className="-mt-10 text-[15px] text-ink-2 sm:-mt-12">
        Drag the load. Largest moment <span ref={moment} className="tabular-nums text-ink" />
      </p>
    </div>
  )
}

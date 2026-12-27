"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { SasaEmblem } from "@/components/sasa-emblem"
import { profile, sections } from "@/lib/content"

/** The floating header from sasa.engineer, underlining the section on screen. */
export function SiteHeader() {
  const [active, setActive] = useState("")
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // A thin band across the middle of the window: whichever section crosses it is the current one.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: "-50% 0px -50% 0px" },
    )
    document.querySelectorAll("header[id], section[id]").forEach((section) => observer.observe(section))
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      observer.disconnect()
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [])

  return (
    <div className="fixed inset-x-2 top-2 z-50 mx-auto max-w-7xl rounded-2xl border border-line-strong/70 bg-paper/85 backdrop-blur-xl sm:inset-x-4 sm:top-3">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        <a href="#intro" className="flex items-center gap-3 text-lg font-bold tracking-tight">
          <SasaEmblem className="size-9" />
          {profile.name}
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`relative inline-flex h-16 items-center text-[15px] transition-colors after:absolute after:inset-x-0 after:bottom-3 after:h-0.5 after:origin-left after:bg-crimson after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100 ${active === id ? "text-ink after:scale-x-100" : "text-ink-2 after:scale-x-0"}`}
            >
              {label}
            </a>
          ))}
          <a href="#connect" className="rounded-lg bg-crimson px-4 py-2 text-[15px] font-medium text-white transition-colors hover:bg-crimson-dark">
            Contact
          </a>
        </nav>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="-mr-2 flex size-11 items-center justify-center lg:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="rounded-b-2xl border-t border-line bg-surface px-4 py-3 lg:hidden">
          {[...sections, { id: "connect", label: "Contact" }].map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-3">
              {label}
            </a>
          ))}
        </nav>
      )}
    </div>
  )
}

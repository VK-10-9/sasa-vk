import type { Role } from "@/lib/content"

/** Roles or schools, newest first. */
export function Timeline({ entries, small }: { entries: Role[]; small?: boolean }) {
  return (
    <ol className="relative border-l-2 border-line-strong">
      {entries.map(({ title, place, from, to, description }) => (
        <li key={title + place} className={`relative pl-7 ${small ? "pb-6 last:pb-0" : "pb-10 last:pb-0"}`}>
          <span
            aria-hidden="true"
            className={`absolute -left-[7px] top-2 size-3 rounded-full border-2 border-paper ${to === "Now" ? "bg-signal" : "bg-ink-3"}`}
          />
          <p className="text-[15px] tabular-nums text-steel">
            {to ? `${from} to ${to === "Now" ? "now" : to}` : `From ${from}`}
          </p>
          <h3 className={`mt-1 font-semibold ${small ? "text-lg" : "text-2xl tracking-tight"}`}>{title}</h3>
          <p className="text-ink-2">{place}</p>
          {description && <p className="mt-2 max-w-xl leading-relaxed">{description}</p>}
        </li>
      ))}
    </ol>
  )
}

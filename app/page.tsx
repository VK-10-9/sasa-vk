import { ArrowRight, ArrowUpRight } from "lucide-react"
import { NameBeam } from "@/components/name-beam"
import { SasaEmblem } from "@/components/sasa-emblem"
import { SiteHeader } from "@/components/site-header"
import { Timeline } from "@/components/timeline"
import { ToolDrawing } from "@/components/tool-drawings"
import { education, profile, projects, roles, sasaTools, socials, writing } from "@/lib/content"

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
const heading = "text-balance text-3xl font-bold tracking-tight sm:text-5xl"
const card = "reveal group flex h-full flex-col rounded-2xl border border-line bg-surface/90 p-6 transition-colors hover:border-crimson sm:p-8"
const arrow = "size-[22px] shrink-0 text-ink-3 transition group-hover:translate-x-1 group-hover:text-signal"
const secondary = "rounded-xl border border-line-strong bg-surface/80 font-semibold transition hover:-translate-y-0.5 hover:border-steel"

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <a href="#sasa" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-crimson focus:px-4 focus:py-2">
        Skip to my work
      </a>
      <SiteHeader />

      <main>
        <header id="intro" className={`${wrap} pb-16 pt-28 sm:pt-32`}>
          <SasaEmblem assemble className="mx-auto size-20 sm:size-24" />
          <div className="rise mt-10" style={{ animationDelay: "0.35s" }}>
            <NameBeam />
          </div>
          <div className="rise mt-12 text-center" style={{ animationDelay: "0.5s" }}>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-ink-2 sm:text-xl sm:leading-relaxed">{profile.intro}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a href="https://sasa.engineer" className="group inline-flex items-center gap-2.5 rounded-xl bg-crimson px-7 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-crimson-dark">
                Visit SASA Engineers
                <ArrowRight aria-hidden="true" size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#connect" className={`${secondary} px-7 py-4`}>
                Contact me
              </a>
            </div>
          </div>
        </header>

        <section id="sasa" aria-labelledby="sasa-heading" className={`${wrap} py-16`}>
          <div className="reveal mx-auto max-w-2xl text-center">
            <h2 id="sasa-heading" className={heading}>What I&apos;m building at SASA Engineers</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-2">
              It began as a college project. Now it is a set of free tools for civil engineers and students who work to
              Indian Standards. They support an engineer&apos;s judgement and never replace it.
            </p>
          </div>
          <div className="relative mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
            {sasaTools.map(({ drawing, name, detail, url }, index) => (
              <a key={name} href={url} className={`${card} ${index % 2 ? "md:pl-14" : "md:pr-14"}`}>
                <ToolDrawing name={drawing} />
                <span className="mt-6 flex items-center justify-between gap-4 text-2xl font-bold">
                  {name}
                  <ArrowRight aria-hidden="true" className={arrow} />
                </span>
                <span className="mt-3 leading-relaxed text-ink-2">{detail}</span>
              </a>
            ))}
            <div className="absolute left-1/2 top-1/2 hidden size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line-strong bg-paper md:grid">
              <SasaEmblem className="size-[60px]" />
            </div>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-heading" className={`${wrap} py-16`}>
          <h2 id="projects-heading" className={`reveal ${heading}`}>Other things I&apos;ve built</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 md:gap-6">
            {projects.map(({ name, result, description, url }) => (
              <a key={name} href={url} className={card}>
                <span className="flex items-center justify-between gap-4 text-2xl font-bold">
                  {name}
                  <ArrowRight aria-hidden="true" className={arrow} />
                </span>
                <span className="mt-3 leading-relaxed text-ink-2">{description}</span>
                <span className="mt-auto pt-4 text-[15px] text-steel">{result}</span>
              </a>
            ))}
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-heading" className="mt-10 border-y border-line bg-surface/70">
          <div className={`${wrap} grid gap-16 py-20 lg:grid-cols-[1.6fr_1fr]`}>
            <div className="reveal">
              <h2 id="experience-heading" className={`mb-12 ${heading}`}>Experience</h2>
              <Timeline entries={roles} />
            </div>
            <div className="reveal">
              <h2 className="mb-10 text-2xl font-bold tracking-tight lg:mt-4">Education</h2>
              <Timeline entries={education} small />
            </div>
          </div>
        </section>

        <section id="writing" aria-labelledby="writing-heading" className={`${wrap} py-20`}>
          <h2 id="writing-heading" className={`reveal ${heading}`}>Writing</h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {writing.map(({ title, topic, url }) => (
              <li key={url} className="reveal">
                <a href={url} className="group flex items-center justify-between gap-4 py-5">
                  <span>
                    <span className="text-lg font-semibold transition-colors group-hover:text-signal">{title}</span>
                    <span className="mt-1 block text-ink-2">{topic}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className={arrow} />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="connect" aria-labelledby="connect-heading" className={`${wrap} pb-24 pt-8`}>
          <div className="reveal rounded-2xl border border-line-strong bg-surface/90 px-6 py-14 text-center sm:px-12 sm:py-20">
            <h2 id="connect-heading" className={heading}>Write to me</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-2">
              About SASA Engineers, a student event or something you are building. I&apos;m based in {profile.location}.
            </p>
            <a href={`mailto:${profile.email}`} className="mt-8 inline-block text-2xl font-bold text-signal underline decoration-2 underline-offset-8 transition-colors hover:text-ink sm:text-4xl">
              {profile.email}
            </a>
            <ul className="mt-12 flex flex-wrap justify-center gap-3">
              {socials.map(({ name, url }) => (
                <li key={name}>
                  <a href={url} rel="me noopener" className={`${secondary} inline-flex items-center gap-2 px-5 py-3`}>
                    {name}
                    <ArrowUpRight aria-hidden="true" className="size-4 text-ink-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-surface">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-6 py-10 text-[15px] text-ink-2`}>
          <a href="https://sasa.engineer" className="flex items-center gap-3 hover:text-signal">
            <SasaEmblem className="size-8" />
            {profile.jobTitle}, {profile.company}
          </a>
          <p>© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </footer>
    </div>
  )
}

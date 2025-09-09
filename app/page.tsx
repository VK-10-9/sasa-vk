"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"

export default function Home() {
  const [isDark, setIsDark] = useState(true)
  const [activeSection, setActiveSection] = useState("")
  const sectionsRef = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3, rootMargin: "0px 0px -20% 0px" },
    )

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <nav className="fixed left-8 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
        <div className="flex flex-col gap-4">
          {["intro", "work", "edu", "connect"].map((section) => (
            <button
              key={section}
              onClick={() => document.getElementById(section)?.scrollIntoView({ behavior: "smooth" })}
              className={`w-2 h-8 rounded-full transition-all duration-500 ${
                activeSection === section ? "bg-primary" : "bg-muted-foreground/30 hover:bg-primary/60"
              }`}
              aria-label={`Navigate to ${section}`}
            />
          ))}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <header
          id="intro"
          ref={(el) => { sectionsRef.current[0] = el; }}
          className="min-h-screen flex items-center opacity-0"
          itemScope
          itemType="https://schema.org/Person"
        >
          <div className="grid lg:grid-cols-5 gap-12 sm:gap-16 w-full">
            <div className="lg:col-span-3 space-y-6 sm:space-y-8">
              <div className="space-y-3 sm:space-y-2">
                <div className="text-sm text-muted-foreground font-mono tracking-wider">CEO / sasa.engineer</div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
                  <span itemProp="name">Vishwanath
                  <br />
                  <span className="text-primary">Koliwad</span></span>
                </h1>
              </div>

              <div className="space-y-6 max-w-md">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  Visionary CEO & Founder driving digital transformation in construction through AI-powered analytics,
                  <span className="text-primary"> cutting-edge technology</span>,
                  <span className="text-primary"> sustainable innovation</span>, and
                  <span className="text-primary"> strategic partnerships</span> that redefine industry standards.
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    Available for partnerships
                  </div>
                  <div>Bangalore, India</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col justify-center space-y-6 sm:space-y-8 mt-8 lg:mt-0">
              <div className="space-y-4 text-center lg:text-left">
                <div className="text-sm text-muted-foreground font-mono">CURRENT ROLE</div>
                <div className="space-y-2">
                  <div className="text-foreground font-medium" itemProp="jobTitle">CEO & Founder</div>
                  <div className="text-muted-foreground" itemProp="worksFor" itemScope itemType="https://schema.org/Organization">
                    <span itemProp="name">@ SASA.engineer</span>
                  </div>
                  <div className="text-xs text-muted-foreground">2020 — Present</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">LEADERSHIP FOCUS</div>
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                  {[
                    "Strategic Vision",
                    "Innovation Leadership",
                    "Business Growth",
                    "Team Building",
                    "Industry Transformation",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs border border-border rounded-full hover:border-primary/50 hover:text-primary transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        <section
          id="work"
          ref={(el) => { sectionsRef.current[1] = el; }}
          className="min-h-screen py-20 sm:py-32 opacity-0"
          itemScope
          itemType="https://schema.org/Organization"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">Professional Journey</h2>
              <div className="text-sm text-muted-foreground font-mono">2024 — 2025</div>
            </div>

            <div className="space-y-8 sm:space-y-12">
              {[
                {
                  year: "2025",
                  role: "Chief Executive Officer",
                  company: "SASA[Smart Architecture & Structural Analytics]",
                  description: "Leading SASA Engineering's mission to revolutionize construction through AI-driven structural analytics. Driving strategic initiatives, scaling operations, and establishing partnerships that position the company as an industry leader in smart construction technology.",
                  achievements: ["Full-time", "6 mos", "Hubli, Karnataka, India", "Hybrid"],
                },
                {
                  year: "2024",
                  role: "Co-Founder",
                  company: "Event Union",
                  description: "Co-founding Event Union to create the world's premier global event community. Building innovative platforms that connect event enthusiasts, organizers, and professionals worldwide, fostering collaboration and creating unparalleled networking opportunities in the events industry.",
                  achievements: ["Self-employed", "1 yr", "Hubli, Karnataka, India", "Hybrid"],
                },
              ].map((project, index) => (
                <div
                  key={index}
                  className="group grid lg:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border/50 hover:border-primary/30 transition-colors duration-500"
                >
                  <div className="lg:col-span-2">
                    <div className="text-xl sm:text-2xl font-light text-muted-foreground group-hover:text-primary transition-colors duration-500">
                      {project.year}
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-medium">{project.role}</h3>
                      <div className="text-muted-foreground">{project.company}</div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed max-w-lg">{project.description}</p>
                  </div>

                  <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end mt-2 lg:mt-0">
                    {project.achievements.map((achievement) => (
                      <span
                        key={achievement}
                        className="px-2 py-1 text-xs text-muted-foreground rounded border border-transparent group-hover:border-primary/30 group-hover:text-primary transition-colors duration-500"
                      >
                        {achievement}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="edu"
          ref={(el) => { sectionsRef.current[2] = el; }}
          className="min-h-screen py-20 sm:py-32 opacity-0"
          itemScope
          itemType="https://schema.org/EducationalOrganization"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">Education</h2>
              <div className="text-sm text-muted-foreground font-mono">2012 — 2028</div>
            </div>

            <div className="space-y-8 sm:space-y-12">
              {[
                {
                  year: "2024",
                  degree: "Bachelor of Engineering - BE",
                  field: "Computer Science Engineering",
                  institution: "KLE Institute of Technology, HUBLI",
                  description: "Pursuing Bachelor of Engineering in Computer Science with focus on software engineering, data structures, algorithms, and emerging technologies. Developing expertise in full-stack development and system design.",
                  achievements: ["SOLIDWORKS", "Communication", "MATLAB", "C++", "Computer-Aided Design (CAD)", "C (Programming Language)", "Embedded Systems"],
                },
                {
                  year: "2022",
                  degree: "Computer Science",
                  field: "11-12th Grade",
                  institution: "Sri Chaitanya Hubli",
                  description: "Completed senior secondary education with strong foundation in mathematics, physics, and computer science. Excelled in programming fundamentals and database management.",
                  achievements: ["SQL", "MySQL", "Python (Programming Language)"],
                },
                {
                  year: "2020",
                  degree: "High School Diploma",
                  field: "9th-10th Grade",
                  institution: "KLE M R SAKHARE SCHOOL",
                  description: "Active member of Interact Club, developing leadership and community service skills. Built strong foundation in mathematics and science with early introduction to programming concepts.",
                  achievements: ["Python (Programming Language)"],
                },
                {
                  year: "2012",
                  degree: "High School Diploma",
                  field: "1st-8th Grade",
                  institution: "Mount Carmel School, Dwarka",
                  description: "Developed fundamental academic skills and early interest in technology. Gained proficiency in essential computer applications and basic web development concepts.",
                  achievements: ["Microsoft Word", "HTML", "Cascading Style Sheets (CSS)", "Arduino IDE", "Microsoft Office", "HTML5", "Microsoft PowerPoint", "Microsoft Excel"],
                },
              ].map((education, index) => (
                <div
                  key={index}
                  className="group grid lg:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border/50 hover:border-primary/30 transition-colors duration-500"
                >
                  <div className="lg:col-span-2">
                    <div className="text-xl sm:text-2xl font-light text-muted-foreground group-hover:text-primary transition-colors duration-500">
                      {education.year}
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-medium">{education.degree}</h3>
                      <div className="text-muted-foreground">{education.field}</div>
                      <div className="text-sm text-muted-foreground">{education.institution}</div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed max-w-lg">{education.description}</p>
                  </div>

                  <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end mt-2 lg:mt-0">
                    {education.achievements.map((achievement) => (
                      <span
                        key={achievement}
                        className="px-2 py-1 text-xs text-muted-foreground rounded border border-transparent group-hover:border-primary/30 group-hover:text-primary transition-colors duration-500"
                      >
                        {achievement}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="connect" ref={(el) => { sectionsRef.current[3] = el; }} className="py-20 sm:py-32 opacity-0">
          <div className="grid lg:grid-cols-2 gap-12 sm:gap-16">
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl font-light">Let's Connect</h2>

              <div className="space-y-6">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  Seeking strategic partnerships, board opportunities, and investment ventures to drive innovation and create transformative impact across industries. Let's collaborate to build the future together.
                </p>

                <div className="space-y-4">
                  <Link
                    href="mailto:vishwanathkoliwad@gmail.com"
                    className="group flex items-center gap-3 text-foreground hover:text-primary transition-colors duration-300"
                  >
                    <span className="text-base sm:text-lg">vishwanathkoliwad@gmail.com</span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              <div className="text-sm text-muted-foreground font-mono">PROFESSIONAL NETWORK</div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: "LinkedIn", handle: "Vishwanath Koliwad", url: "https://www.linkedin.com/in/vishwanath-koliwad/" },
                  { name: "Company", handle: "sasa.engineer", url: "https://sasa.engineer" },
                  { name: "Github", handle: "VK-10-9", url: "https://github.com/VK-10-9" },
                  { name: "Portfolio", handle: "vk.vishwadev.tech", url: "https://vk.vishwadev.tech/" },
                ].map((social) => (
                  <Link
                    key={social.name}
                    href={social.url}
                    className="group p-4 border border-border rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="text-foreground group-hover:text-white transition-colors duration-300">
                        {social.name}
                      </div>
                      <div className="text-sm text-muted-foreground group-hover:text-white/80 transition-colors duration-300">
                        {social.handle}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="py-12 sm:py-16 border-t border-border">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 sm:gap-8">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">© 2025 sasa.engineer | Vishwanath Koliwad. All rights reserved.</div>
              <div className="text-xs text-muted-foreground">Visionary CEO & Technology Innovator</div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="group p-3 rounded-lg border border-border hover:border-primary/50 transition-all duration-300"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707a1 1 0 001.414 0zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>

              <button className="group p-3 rounded-lg border border-border hover:border-primary/50 transition-all duration-300">
                <svg
                  className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </footer>
      </main>

      <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none"></div>
    </div>
  )
}

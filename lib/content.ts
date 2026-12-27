/** The site's copy lives here. Edit this file to update the page. */

/** The public address of this page. Used for SEO tags, robots and the sitemap. */
export const SITE_URL = "https://vk.sasa.engineer"

export const profile = {
  firstName: "Vishwanath",
  lastName: "Koliwad",
  name: "Vishwanath Koliwad",
  jobTitle: "Founder and CEO",
  company: "SASA Engineers",
  location: "Delhi and Hubballi, India",
  email: "vk@sasa.engineer",
  intro:
    "I founded SASA Engineers, where we make structural calculators that show their working. I also study computer science at KLE Institute of Technology in Hubballi.",
  description:
    "Vishwanath Koliwad is the founder and CEO of SASA Engineers, which makes structural engineering calculators based on Indian Standards.",
}

export const sections = [
  { id: "sasa", label: "SASA Engineers" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "writing", label: "Writing" },
]

export const sasaTools = [
  { drawing: "load", name: "Load Calculator", detail: "Size a beam, column, slab or footing", url: "https://sasa.engineer/load-calculator" },
  { drawing: "force", name: "Force Calculator", detail: "Load combinations, earthquake and wind", url: "https://sasa.engineer/force-calculator" },
  { drawing: "beam", name: "Beam Analyzer", detail: "Drag loads and watch shear, moment and sag", url: "https://sasa.engineer/beam-analyzer" },
  { drawing: "rebar", name: "Rebar Designer", detail: "Bars and stirrups from moment and shear", url: "https://sasa.engineer/rebar-designer" },
] as const

export const projects = [
  {
    name: "Zero-Barrier Jobs",
    result: "3rd place, ONEST Hackathon 2025",
    description: "Apply for a job with a missed call, an SMS or a WhatsApp voice note, in your own language.",
    url: "https://vk.vishwadev.tech/projects/4",
  },
  {
    name: "ClauseWala",
    result: "Version 2.0 is being built",
    description: "Drafting contracts for Indian startups with the help of AI.",
    url: "https://clausewala.in",
  },
  {
    name: "Rover-32",
    result: "2nd place, college project",
    description: "A small ESP32 robot that streams video, avoids obstacles and looks for emergencies.",
    url: "https://vk.vishwadev.tech/projects/7",
  },
  {
    name: "LAHU",
    result: "3rd place, college competition",
    description: "Connects blood donors with the hospitals and blood banks that need them.",
    url: "https://vk.vishwadev.tech/projects/6",
  },
]

export type Role = { title: string; place: string; from: string; to?: string; description?: string }

export const roles: Role[] = [
  {
    title: "State Convener",
    place: "Think India, North Karnataka",
    from: "Jan 2026",
    to: "Now",
    description: "Running student programmes and policy events across the region's colleges.",
  },
  {
    title: "Secretary",
    place: "IEEE KLEIT Student Branch",
    from: "Dec 2025",
    to: "Now",
    description: "Looking after operations, workshops and technical events.",
  },
  {
    title: "Founder and CEO",
    place: "SASA Engineers",
    from: "Sep 2025",
    to: "Now",
    description:
      "Turned a college project that won first prize into a company. I was its lead developer from April 2025.",
  },
  {
    title: "Lead",
    place: "CodeNex KLEIT",
    from: "Mar 2025",
    to: "Now",
    description: "Leading the college developer club, with coding workshops and mentoring for juniors.",
  },
  {
    title: "Co-founder",
    place: "Event Union",
    from: "Oct 2024",
    to: "Now",
    description: "A community for people who go to events and people who run them.",
  },
]

export const education: Role[] = [
  { title: "BE, Computer Science Engineering", place: "KLE Institute of Technology, Hubballi", from: "2024", to: "2028" },
  { title: "Classes 11 and 12", place: "Sri Chaitanya, Hubballi", from: "2022" },
  { title: "Classes 9 and 10", place: "KLE M R Sakhare School", from: "2020" },
  { title: "Classes 1 to 8", place: "Mount Carmel School, Dwarka", from: "2012" },
]

export const writing = [
  { title: "Four weeks in YUVA Validate", topic: "Testing startup ideas", url: "https://vk.vishwadev.tech/blog/yuva-validate-four-weeks" },
  { title: "Why I built ClauseWala", topic: "Listening before building", url: "https://vk.vishwadev.tech/blog/why-i-built-clausewala" },
  { title: "Technology that listens", topic: "From code to community", url: "https://vk.vishwadev.tech/blog/technology-that-listens" },
  { title: "From missed calls to meaningful connections", topic: "My first hackathon", url: "https://vk.vishwadev.tech/blog/my-first-hackathon-journey" },
  { title: "What it took to organise Code Bharath 2025", topic: "Running a student hackathon", url: "https://vk.vishwadev.tech/blog/code-bharath-2025" },
]

export const socials = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/vishwanath-koliwad/" },
  { name: "GitHub", url: "https://github.com/VK-10-9" },
  { name: "All my work", url: "https://vk.vishwadev.tech/" },
]

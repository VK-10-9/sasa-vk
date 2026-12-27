import type React from "react"
import type { Metadata, Viewport } from "next"
import { IBM_Plex_Sans } from "next/font/google"
import { BlueprintField } from "@/components/blueprint-field"
import { profile, SITE_URL, socials } from "@/lib/content"
import "./globals.css"

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plex",
})

const title = `${profile.name}, ${profile.jobTitle} of ${profile.company}`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: profile.description,
  authors: [{ name: profile.name }],
  alternates: { canonical: "/" },
  openGraph: { title, description: profile.description, url: "/", siteName: profile.name, locale: "en_IN", type: "profile" },
  twitter: { card: "summary_large_image", title, description: profile.description },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
}

export const viewport: Viewport = {
  themeColor: "#060A17",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.jobTitle,
    description: profile.description,
    url: SITE_URL,
    worksFor: { "@type": "Organization", name: profile.company, url: "https://sasa.engineer" },
    affiliation: { "@type": "CollegeOrUniversity", name: "KLE Institute of Technology" },
    address: { "@type": "PostalAddress", addressLocality: "Hubballi", addressRegion: "Karnataka", addressCountry: "IN" },
    sameAs: socials.map(({ url }) => url),
  }

  return (
    <html lang="en" className={plex.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <BlueprintField />
        {children}
      </body>
    </html>
  )
}

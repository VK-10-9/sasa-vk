import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Vishwanath Koliwad - CEO & Founder | SASA Engineering | AI-Powered Construction Analytics",
  description: "Visionary CEO & Founder of SASA Engineering driving digital transformation in construction through AI-powered analytics, sustainable innovation, and strategic partnerships. Expert in structural engineering and technology leadership.",
  keywords: [
    "Vishwanath Koliwad",
    "CEO",
    "Founder",
    "SASA Engineering",
    "Structural Analytics",
    "AI Construction",
    "Smart Architecture",
    "Engineering Leadership",
    "Technology Innovation",
    "Sustainable Construction",
    "Event Union",
    "Computer Science Engineering",
    "Hubli Karnataka",
    "Construction Technology",
    "Digital Transformation"
  ],
  authors: [{ name: "Vishwanath Koliwad" }],
  creator: "Vishwanath Koliwad",
  publisher: "SASA Engineering",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://sasa.engineer"),
  alternates: {
    canonical: "https://sasa.engineer",
  },
  openGraph: {
    title: "Vishwanath Koliwad - CEO & Founder | SASA Engineering",
    description: "Visionary CEO & Founder driving digital transformation in construction through AI-powered analytics, sustainable innovation, and strategic partnerships.",
    url: "https://sasa.engineer",
    siteName: "SASA Engineering",
    images: [
      {
        url: "/professional-ceo-headshot-of-indian-businessman-in.jpg",
        width: 1200,
        height: 630,
        alt: "Vishwanath Koliwad - CEO & Founder of SASA Engineering",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishwanath Koliwad - CEO & Founder | SASA Engineering",
    description: "Visionary CEO & Founder driving digital transformation in construction through AI-powered analytics, sustainable innovation, and strategic partnerships.",
    images: ["/professional-ceo-headshot-of-indian-businessman-in.jpg"],
    creator: "@vishwanathkoliwad",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Vishwanath Koliwad",
    "jobTitle": "CEO & Founder",
    "worksFor": {
      "@type": "Organization",
      "name": "SASA Engineering",
      "url": "https://sasa.engineer",
      "description": "Smart Architecture & Structural Analytics - AI-powered construction technology"
    },
    "description": "Visionary CEO & Founder driving digital transformation in construction through AI-powered analytics, sustainable innovation, and strategic partnerships.",
    "url": "https://sasa.engineer",
    "sameAs": [
      "https://www.linkedin.com/in/vishwanath-koliwad/",
      "https://github.com/VK-10-9",
      "https://vk.vishwadev.tech/"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Hubli",
      "addressRegion": "Karnataka",
      "addressCountry": "India"
    },
    "alumniOf": [
      {
        "@type": "EducationalOrganization",
        "name": "KLE Institute of Technology"
      },
      {
        "@type": "EducationalOrganization",
        "name": "Sri Chaitanya Hubli"
      }
    ],
    "knowsAbout": [
      "Structural Engineering",
      "AI & Machine Learning",
      "Construction Technology",
      "Computer Science",
      "Business Leadership",
      "Sustainable Innovation",
      "Event Management"
    ],
    "hasOccupation": [
      {
        "@type": "Occupation",
        "name": "Chief Executive Officer",
        "occupationLocation": {
          "@type": "Organization",
          "name": "SASA Engineering"
        }
      },
      {
        "@type": "Occupation",
        "name": "Co-Founder",
        "occupationLocation": {
          "@type": "Organization",
          "name": "Event Union"
        }
      }
    ]
  }

  return (
    <html lang="en" className={`${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#000000" />
        <meta name="msapplication-TileColor" content="#000000" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}

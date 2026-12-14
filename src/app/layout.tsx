import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SessionProviderWrapper } from "@/components/providers/session-provider";

const siteUrl  = "https://problem.wohotech.in";
const siteName = "WohoCode";
const siteDesc = "WohoCode is a free platform to practice 100+ coding problems with an online judge. Master DSA, algorithms, and competitive programming — all in one place.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default:  "WohoCode | Practice Coding Problems Online — DSA & Algorithms",
    template: `%s | ${siteName}`,
  },
  description: siteDesc,
  keywords: [
    "coding problems online", "DSA practice", "algorithms practice",
    "competitive programming", "online judge", "leetcode alternative",
    "data structures problems", "coding interview prep", "wohocode",
    "wohotech coding", "java problems online", "python dsa problems",
  ],
  alternates: { canonical: siteUrl },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title:       siteName,
    description: siteDesc,
    type:        "website",
    url:         siteUrl,
    siteName,
    locale:      "en_IN",
    images: [{
      url:    `${siteUrl}/og-image.png`,
      width:  1200,
      height: 630,
      alt:    "WohoCode — Practice Coding Problems Online",
    }],
  },

  twitter: {
    card:        "summary_large_image",
    title:       siteName,
    description: siteDesc,
    images:      [`${siteUrl}/og-image.png`],
    creator:     "@wohotech",
  },

  other: {
    "geo.region":       "IN",
    "geo.country":      "India",
    "geo.placename":    "India",
    "ICBM":             "20.5937, 78.9629",
    "content-language": "en-IN",
    "classification":   "Technology, Education, Developer Tools",
    "category":         "Education",
    "coverage":         "Worldwide",
    "distribution":     "Global",
    "rating":           "General",
    "revisit-after":    "3 days",
  },
};

export const viewport: Viewport = {
  width:        "device-width",
  initialScale: 1,
  themeColor:   "#0f0f0f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const webSiteJsonLd = {
    "@context":  "https://schema.org",
    "@type":     "WebSite",
    "@id":       `${siteUrl}/#website`,
    name:        siteName,
    url:         siteUrl,
    description: siteDesc,
    inLanguage:  "en-IN",
    publisher:   { "@id": `${siteUrl}/#organization` },
    potentialAction: {
      "@type":       "SearchAction",
      target:        `${siteUrl}/problems?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type":    "Organization",
    "@id":      `${siteUrl}/#organization`,
    name:       "WoHoTech",
    url:        "https://wohotech.in",
    sameAs:     ["https://wohotech.in"],
  };

  const educationalJsonLd = {
    "@context":        "https://schema.org",
    "@type":           "EducationalOrganization",
    name:              siteName,
    url:               siteUrl,
    description:       siteDesc,
    educationalLevel:  "Intermediate to Advanced",
    teaches:           ["Data Structures", "Algorithms", "Competitive Programming"],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="min-h-screen bg-[#1a1a1a] text-[#eff1f6] antialiased" suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(educationalJsonLd) }} />
        <SessionProviderWrapper>{children}</SessionProviderWrapper>
      </body>
    </html>
  );
}

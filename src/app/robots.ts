import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://problem.wohotech.in";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow:    ["/", "/problems", "/code"],
        disallow: ["/api/", "/auth/"],
      },
      { userAgent: "GPTBot",        allow: "/", disallow: ["/api/", "/auth/"] },
      { userAgent: "Google-Extended",allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "ClaudeBot",     allow: "/" },
      { userAgent: "Bingbot",       allow: "/", disallow: ["/api/", "/auth/"] },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

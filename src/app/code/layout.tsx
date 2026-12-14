import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online Code Editor — Run Code in Browser | WohoCode",
  description: "Free online code editor on WohoCode. Write and run JavaScript, Python, C++, Java, TypeScript and more directly in your browser — no setup or installation needed.",
  keywords: ["online compiler", "code editor", "javascript online", "python online", "c++ online", "java online"],
  alternates: { canonical: "/code" },
  openGraph: {
    title: "WohoCode Editor — Free Online Compiler",
    description: "Write and run JavaScript, Python, C++, Java in your browser. Free, fast, no signup needed.",
    url: "/code",
    type: "website",
  },
};

export default function CodeEditorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

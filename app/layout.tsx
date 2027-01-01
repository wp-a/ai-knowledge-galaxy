import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const initDocumentScript = `
document.documentElement.removeAttribute("trancy-version");
document.documentElement.removeAttribute("data-trancy-version");
try {
  const raw = localStorage.getItem("ai-knowledge-galaxy-theme-v1");
  if (raw) {
    const parsed = JSON.parse(raw);
    const theme = parsed && parsed.state && parsed.state.theme;
    if (theme === "dark" || theme === "light") {
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    }
  }
} catch (_) {}
`;

export const metadata: Metadata = {
  title: "AI Knowledge Atlas · Interactive AI Engineering Roadmap",
  description: "Structured AI engineering skill tree, career learning tracks, and bilingual deep-dive guides across 140 core concepts.",
  other: {
    google: "notranslate",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      translate="no"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="h-full overflow-hidden bg-[var(--bg)] text-[var(--text)]">
        <Script id="remove-extension-injected-attributes" strategy="beforeInteractive">
          {initDocumentScript}
        </Script>
        {children}
      </body>
    </html>
  );
}

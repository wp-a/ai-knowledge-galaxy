import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

const removeExtensionInjectedAttributes = `
document.documentElement.removeAttribute("trancy-version");
document.documentElement.removeAttribute("data-trancy-version");
`;

export const metadata: Metadata = {
  title: "AI Knowledge Galaxy",
  description: "A 3D AI learning galaxy with curated resources for every concept.",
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
      translate="no"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-hidden bg-[var(--bg)] text-[var(--text)]">
        <Script id="remove-extension-injected-attributes" strategy="beforeInteractive">
          {removeExtensionInjectedAttributes}
        </Script>
        {children}
      </body>
    </html>
  );
}

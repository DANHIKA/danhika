import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Watcher } from "@/components/ui/watcher";
import Preloader from "@/components/preloader";
import ScrollIndicator from "@/components/scroll-indicator";
import { HeroNavProvider } from "@/lib/hero-nav-context";
import { onest } from "./fonts";

export const metadata: Metadata = {
  title: "Daniel Ntandika | Portfolio",
  description: "Business Applications Developer & Full Stack Developer building enterprise systems with JavaScript/TypeScript, React, Node.js, .NET, and the Microsoft Power Platform.",
  keywords: ["portfolio", "business applications developer", "full stack developer", "web development", "React", "TypeScript", "Next.js", "Power Platform"],
  authors: [{ name: "Daniel Ntandika", url: "https://portfolio-vert-zeta-3zljuxqg7n.vercel.app/" }],
  creator: "Daniel Ntandika",
  publisher: "Daniel Ntandika",
  openGraph: {
    title: "Daniel Ntandika | Portfolio",
    description: "Business Applications Developer & Full Stack Developer building enterprise systems with JavaScript/TypeScript, React, Node.js, .NET, and the Microsoft Power Platform.",
    url: "https://portfolio-vert-zeta-3zljuxqg7n.vercel.app/",
    siteName: "Daniel's Portfolio",
    images: [
      {
        url: "https://portfolio-vert-zeta-3zljuxqg7n.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Daniel Ntandika's Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniel Ntandika | Portfolio",
    description: "Business Applications Developer & Full Stack Developer building enterprise systems with JavaScript/TypeScript, React, Node.js, .NET, and the Microsoft Power Platform.",
    images: ["https://portfolio-vert-zeta-3zljuxqg7n.vercel.app/twitter-image.jpg"],
    creator: "@danhika",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`h-full ${onest.variable}`}>
      <head>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&display=swap');`}</style>
      </head>
      <body className="antialiased bg-background h-full">
        <Preloader />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <HeroNavProvider>
            {/* Header stays outside .page-reveal: that div's "revealed" state sets a
                (visually no-op) transform, which would otherwise create a containing
                block for this fixed-position header and break its pinning on scroll. */}
            <Header />
            <ScrollIndicator />
            <div className="w-full page-reveal">
              <div className="relative mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24">
                <main>
                  {children}
                </main>
              </div>
              <Footer />
            </div>
            <div className="fixed bottom-6 right-6 z-50">
              <Watcher size={64} shape="Ball" eyes="Slant" eyeHeight={1.6} />
            </div>
          </HeroNavProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
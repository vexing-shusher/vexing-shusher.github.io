import type { ReactNode } from "react";
import type { Metadata } from "next";
import { IBM_Plex_Mono, VT323 } from "next/font/google";
import { BootSequence } from "@/components/boot-sequence";
import { NavTabs } from "@/components/nav-tabs";
import { StatusBar } from "@/components/status-bar";
import { ThemeSwitch } from "@/components/theme-switch";
import { TerminalFrame } from "@/components/terminal-frame";
import { SITE } from "@/lib/metadata";
import { themeBootScript } from "@/lib/theme-script";
import "./globals.css";

const display = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const body = IBM_Plex_Mono({
  weight: ["400", "600"],
  subsets: ["latin", "cyrillic"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Yury Davydov",
    template: "%s · Yury Davydov",
  },
  description:
    "I'm an AI engineer in Bangkok. I build LLM features, recommenders and real-time vision systems, and I'm open to new roles.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <TerminalFrame>
          <div className="topbar">
            <NavTabs />
            <ThemeSwitch />
          </div>
          <main id="content" tabIndex={-1}>
            {children}
          </main>
          <StatusBar />
        </TerminalFrame>
        <BootSequence />
      </body>
    </html>
  );
}

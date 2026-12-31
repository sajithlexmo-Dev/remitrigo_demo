import type { Metadata } from "next";
import { Jost } from "next/font/google";
import { Suspense } from "react";
import { Header, HeaderFallback } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop, MotionEffects } from "@/components/Motion";
import { TopBar } from "@/components/TopBar";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Remitrigo Pvt Ltd | Skilled professionals for builders and tradies",
    template: "%s | Remitrigo Pvt Ltd",
  },
  description:
    "Remitrigo Pvt Ltd provides skilled professionals to builders and tradies across Australia: estimating, contract administration, marketing, project management, accounting and bookkeeping.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" data-scroll-behavior="smooth" className={`${jost.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <div
          className="scroll-progress fixed inset-x-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-brand-light via-brand to-brand-dark"
          aria-hidden="true"
        />
        <TopBar />
        <Suspense fallback={<HeaderFallback />}>
          <Header />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
        <MotionEffects />
      </body>
    </html>
  );
}

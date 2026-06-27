"use client";

import { LanguageProvider } from "@/components/language-provider";
import { Header } from "@/components/header";
import {
  About,
  Businesses,
  Certifications,
  Footer,
  Hero,
  Projects,
  Stats,
} from "@/components/sections";

export function Site() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <Businesses />
        <Projects />
        <Certifications />
        <Stats />
      </main>
      <Footer />
    </LanguageProvider>
  );
}

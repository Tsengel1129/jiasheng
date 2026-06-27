"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/language-provider";
import { BRAND, NAV } from "@/lib/content";

function Monogram({ condensed }: { condensed: boolean }) {
  return (
    <span
      className={`grid place-items-center rounded-[10px] border border-gold/40 bg-gradient-to-br from-gold/25 to-transparent font-semibold tracking-tight text-gold-2 transition-all duration-300 ${
        condensed ? "h-9 w-9 text-sm" : "h-11 w-11 text-base"
      }`}
      aria-hidden
    >
      {BRAND.monogram}
    </span>
  );
}

export function Header() {
  const { lang, toggle, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-ink/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className={`group flex items-center gap-3 transition-all duration-300 ${
            scrolled ? "py-3" : "py-5"
          }`}
        >
          <Monogram condensed={scrolled} />
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-semibold tracking-wide text-fg">
              {t(BRAND.short)}
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-faint sm:block">
              {lang === "zh"
                ? "JIASHENG INTERNATIONAL"
                : "Hulunbuir · Inner Mongolia"}
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group relative text-sm font-medium text-muted transition-colors hover:text-fg"
            >
              {t(item.label)}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LangToggle lang={lang} toggle={toggle} />

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-line text-fg transition-colors hover:border-line-strong lg:hidden"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0.5"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-0.5 w-5 bg-current transition-all duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-2.5"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu sheet */}
      <div
        className={`overflow-hidden border-t border-line bg-ink/95 backdrop-blur-xl transition-[max-height] duration-[400ms] ease-out lg:hidden ${
          open ? "max-h-96" : "max-h-0 border-t-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col px-5 py-2 sm:px-8">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="border-b border-line/60 py-3.5 text-base font-medium text-muted transition-colors hover:text-gold-2"
            >
              {t(item.label)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function LangToggle({
  lang,
  toggle,
}: {
  lang: "zh" | "en";
  toggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={lang === "zh" ? "Switch to English" : "切换为中文"}
      className="flex items-center rounded-full border border-line-strong bg-white/[0.03] p-0.5 text-xs font-semibold transition-colors hover:border-gold/50"
    >
      <span
        className={`rounded-full px-3 py-1.5 transition-colors ${
          lang === "zh" ? "bg-gold text-ink" : "text-muted"
        }`}
      >
        中
      </span>
      <span
        className={`rounded-full px-3 py-1.5 transition-colors ${
          lang === "en" ? "bg-gold text-ink" : "text-muted"
        }`}
      >
        EN
      </span>
    </button>
  );
}

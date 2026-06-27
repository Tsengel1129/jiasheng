"use client";

import { useLang } from "@/components/language-provider";
import { CountUp, Reveal } from "@/components/reveal";
import {
  ABOUT,
  BRAND,
  CERTS,
  CERTS_INTRO,
  CERTS_NOTE,
  CONTACT,
  HERO,
  img,
  NAV,
  PHOTOS,
  PROJECTS,
  PROJECTS_INTRO,
  SEGMENTS,
  STATS,
  STATS_INTRO,
} from "@/lib/content";

/* --------------------------- shared bits --------------------------- */

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-gold/70" />
      <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-2">
        {children}
      </span>
    </div>
  );
}

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden
    width="18"
    height="18"
  >
    <path
      d="M5 12h14m0 0-6-6m6 6-6 6"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ------------------------------- Hero ------------------------------ */

export function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Cover image */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img(PHOTOS.hero, 2100, 80)}
          alt=""
          fetchPriority="high"
          className="h-full w-full animate-slow-zoom object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/35 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_120%,rgba(7,10,17,0.9),transparent)]" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pb-24 pt-32 sm:px-8">
        <Reveal className="max-w-3xl">
          <Kicker>{t(HERO.kicker)}</Kicker>
        </Reveal>

        <Reveal delay={120} className="mt-7 max-w-4xl">
          <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="gold-gradient-text">{t(HERO.titleA)}</span>
            <br />
            <span className="text-fg">{t(HERO.titleB)}</span>
          </h1>
        </Reveal>

        <Reveal delay={240} className="mt-7 max-w-2xl">
          <p className="text-balance text-base leading-relaxed text-muted sm:text-lg">
            {t(HERO.subtitle)}
          </p>
        </Reveal>

        <Reveal delay={360} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#businesses"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:bg-gold-2 hover:shadow-[0_0_40px_-8px] hover:shadow-gold/60"
          >
            {t(HERO.ctaPrimary)}
            <Arrow className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-7 py-3.5 text-sm font-semibold text-fg transition-colors hover:border-gold/60 hover:text-gold-2"
          >
            {t(HERO.ctaSecondary)}
          </a>
        </Reveal>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
        <div className="flex flex-col items-center gap-2 text-faint">
          <span className="text-[10px] uppercase tracking-[0.3em]">
            {t(HERO.scroll)}
          </span>
          <span className="animate-nudge text-gold-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M12 5v14m0 0-6-6m6 6 6-6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ About ------------------------------ */

export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="scroll-mt-20 bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <Kicker>{t(ABOUT.tag)}</Kicker>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
                {t(ABOUT.title)}
              </h2>
            </Reveal>
            <div className="mt-7 space-y-5">
              {ABOUT.body.map((p, i) => (
                <Reveal key={i} delay={180 + i * 90}>
                  <p className="text-[15px] leading-relaxed text-muted sm:text-base">
                    {t(p)}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={150} className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img(PHOTOS.about, 1100, 80)}
                alt=""
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            </div>
            {/* gold accent frame */}
            <div className="absolute -bottom-4 -right-4 -z-10 hidden h-40 w-40 rounded-2xl border border-gold/40 sm:block" />
          </Reveal>
        </div>

        {/* Pillars */}
        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {ABOUT.pillars.map((p, i) => (
            <Reveal key={i} delay={i * 110} className="bg-panel">
              <div className="h-full p-8">
                <span className="text-sm font-semibold text-gold-2">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-fg">
                  {t(p.title)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {t(p.text)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- Businesses --------------------------- */

export function Businesses() {
  const { lang, t } = useLang();
  return (
    <section
      id="businesses"
      className="scroll-mt-20 border-y border-line bg-ink-2 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <Kicker>
                {lang === "zh" ? "产业板块" : "What We Do"}
              </Kicker>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
                {lang === "zh"
                  ? "七大核心产业，协同驱动增长"
                  : "Seven core industries, driving growth together"}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {lang === "zh"
                ? "从城市与能源到科技与资源，我们在关键产业链上构建一体化能力。"
                : "From cities and energy to technology and resources, we build integrated capability across critical value chains."}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SEGMENTS.map((seg, i) => (
            <Reveal key={i} delay={(i % 3) * 90}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel transition-all duration-500 hover:-translate-y-1.5 hover:border-line-strong hover:shadow-card">
                <div className="relative aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img(seg.photo, 800, 72)}
                    alt={t(seg.title)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/30 to-transparent" />
                  <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-lg border border-white/20 bg-ink/50 text-xs font-semibold text-gold-2 backdrop-blur-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-fg">
                    {t(seg.title)}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                    {t(seg.text)}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-faint transition-colors group-hover:text-gold-2">
                    {lang === "zh" ? "了解更多" : "Learn more"}
                    <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Projects ---------------------------- */

export function Projects() {
  const { t } = useLang();
  return (
    <section id="projects" className="scroll-mt-20 bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <Kicker>{t(PROJECTS_INTRO.tag)}</Kicker>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
              {t(PROJECTS_INTRO.title)}
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={i} delay={(i % 2) * 110}>
              <article className="group relative h-[420px] overflow-hidden rounded-2xl border border-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img(p.photo, 1100, 76)}
                  alt={t(p.title)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink/40 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-gold-2 backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {t(p.location)}
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold text-fg">
                    {t(p.title)}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted/90">
                    {t(p.text)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------- Certifications ------------------------- */

function Seal({ code }: { code: string }) {
  const num = code.split(" ")[1] ?? code;
  return (
    <div className="relative grid h-20 w-20 place-items-center rounded-full border border-gold/40 bg-gradient-to-br from-gold/15 to-transparent transition-transform duration-500 group-hover:scale-105">
      <div className="grid h-[68px] w-[68px] place-items-center rounded-full border border-gold/25">
        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-2">
          ISO
        </span>
        <span className="text-lg font-bold leading-none text-fg">{num}</span>
      </div>
    </div>
  );
}

export function Certifications() {
  const { t } = useLang();
  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-y border-line bg-ink-2 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Kicker>{t(CERTS_INTRO.tag)}</Kicker>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
                {t(CERTS_INTRO.title)}
              </h2>
            </Reveal>
            <Reveal delay={170}>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
                {t(CERTS_INTRO.body)}
              </p>
            </Reveal>
            <Reveal delay={230}>
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/[0.06] px-4 py-2 text-xs font-medium text-gold-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="m20 6-11 11-5-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t(CERTS_NOTE)}
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {CERTS.map((c, i) => (
              <Reveal key={c.code} delay={(i % 3) * 80}>
                <div className="group flex h-full flex-col items-center rounded-2xl border border-line bg-panel p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-gold/40">
                  <Seal code={c.code} />
                  <p className="mt-5 text-sm font-semibold text-fg">{c.code}</p>
                  <p className="mt-1 text-xs leading-snug text-muted">
                    {t(c.name)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Stats ------------------------------ */

export function Stats() {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img(PHOTOS.stats, 1800, 70)}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink to-ink/70" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal className="flex justify-center">
            <Kicker>{t(STATS_INTRO.tag)}</Kicker>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {t(STATS_INTRO.title)}
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={i}
              delay={i * 110}
              className={`px-4 text-center ${
                i !== STATS.length - 1 ? "lg:border-r lg:border-line" : ""
              }`}
            >
              <div className="text-5xl font-bold tracking-tight text-fg sm:text-6xl">
                <span className="gold-gradient-text">
                  <CountUp value={s.value} suffix={s.suffix} />
                </span>
              </div>
              <p className="mt-3 text-sm font-medium uppercase tracking-wider text-muted">
                {t(s.label)}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Footer ----------------------------- */

function ContactRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <>
      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-faint">
        {label}
      </span>
      <span className="mt-1 block text-base text-fg transition-colors group-hover:text-gold-2">
        {value}
      </span>
    </>
  );
  return (
    <div className="group border-t border-line py-5">
      {href ? (
        <a href={href} className="block">
          {inner}
        </a>
      ) : (
        inner
      )}
    </div>
  );
}

export function Footer() {
  const { lang, t } = useLang();
  return (
    <footer id="contact" className="scroll-mt-20 bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <Kicker>{t(CONTACT.tag)}</Kicker>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 max-w-md text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
                {t(CONTACT.title)}
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
                {t(CONTACT.text)}
              </p>
            </Reveal>
            <Reveal delay={220}>
              <a
                href={`mailto:${CONTACT.email}`}
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:bg-gold-2 hover:shadow-[0_0_40px_-8px] hover:shadow-gold/60"
              >
                {lang === "zh" ? "发送邮件" : "Email us"}
                <Arrow className="transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <div className="rounded-2xl border border-line bg-panel p-7 sm:p-9">
              <p className="text-lg font-semibold text-fg">{t(BRAND.full)}</p>
              <div className="mt-2">
                <ContactRow
                  label={t(CONTACT.labels.email)}
                  value={CONTACT.email}
                  href={`mailto:${CONTACT.email}`}
                />
                <ContactRow
                  label={t(CONTACT.labels.phone)}
                  value={CONTACT.phone}
                  href={`tel:${CONTACT.phone}`}
                />
                <ContactRow
                  label={t(CONTACT.labels.address)}
                  value={t(CONTACT.address)}
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span
              className="grid h-10 w-10 place-items-center rounded-[10px] border border-gold/40 bg-gradient-to-br from-gold/25 to-transparent text-sm font-semibold text-gold-2"
              aria-hidden
            >
              {BRAND.monogram}
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-fg">{t(BRAND.short)}</p>
              <p className="text-xs text-faint">
                © {new Date().getFullYear()} {t(BRAND.short)}.{" "}
                {t(CONTACT.rights)}
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-faint transition-colors hover:text-gold-2"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

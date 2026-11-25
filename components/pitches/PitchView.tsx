import Image from "next/image";
import { ArrowDown, Check, Image as ImageGlyph, Mail, Play } from "lucide-react";
import type { Pitch, PitchCard, PitchDemoItem } from "@/content/pitches/types";
import { CONTACT } from "@/lib/site-config";
import PitchHeader from "./PitchHeader";
import { PitchIconGlyph, WhatsAppIcon } from "./icons";
import { FlowLine, Reveal, ScrollProgress } from "./motion";
import { emailLink, formatPitchDate, themeVars, whatsappLink } from "./theme";

const container = "container mx-auto max-w-6xl";
const section = "relative px-4 sm:px-6 py-20 sm:py-28";

/** Renders "*phrase*" in a headline as accent italic. */
function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={i} className="italic text-(--p-accent)">
            {part.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function SectionHeading({ index, title, intro, center = false }: { index: number; title: string; intro: string; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-(--p-muted) ${center ? "justify-center" : ""}`}>
        <span className="text-(--p-accent)">{String(index).padStart(2, "0")}</span>
        <span className="h-px w-10 bg-(--p-border)" aria-hidden="true" />
      </p>
      <h2 className="font-display text-4xl leading-[1.05] text-(--p-text) sm:text-6xl">{title}</h2>
      <p className="mt-5 text-base leading-relaxed text-(--p-text-2) sm:text-lg">{intro}</p>
    </Reveal>
  );
}

function IconTile({ card, size = "md" }: { card: Pick<PitchCard, "icon">; size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-14 w-14 sm:h-16 sm:w-16 rounded-2xl" : "h-12 w-12 rounded-xl";
  const glyph = size === "lg" ? "h-6 w-6 sm:h-7 sm:w-7" : "h-5 w-5";
  return (
    <span className={`relative grid shrink-0 place-items-center border border-(--p-border) bg-(--p-elevated) text-(--p-accent) ${box}`}>
      <PitchIconGlyph name={card.icon} className={glyph} />
    </span>
  );
}

function demoLayout(item: PitchDemoItem) {
  return item.layout ?? (item.frame === "phone" ? "narrow" : "full");
}

const demoSpan = { full: "lg:col-span-3", side: "lg:col-span-3", wide: "lg:col-span-2", narrow: "lg:col-span-1" } as const;

function DemoFrame({ item }: { item: PitchDemoItem }) {
  const isPhone = item.frame === "phone";
  // Real file shape when known, so screenshots are never cropped.
  const aspect = item.width && item.height ? { aspectRatio: `${item.width} / ${item.height}` } : undefined;
  const wide = demoLayout(item) === "full";
  const media = item.src ? (
    item.kind === "video" ? (
      <video
        src={item.src}
        poster={item.poster}
        controls
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full bg-black object-cover"
      />
    ) : (
      <Image
        src={item.src}
        alt={item.alt ?? item.title}
        fill
        sizes={
          isPhone
            ? "280px"
            : item.minWidth
              ? `(max-width: ${item.minWidth}px) ${item.minWidth}px, (max-width: 1200px) 100vw, 1152px`
              : wide
                ? "(max-width: 1200px) 100vw, 1152px"
                : "(max-width: 1024px) 100vw, 760px"
        }
        className="object-cover object-top"
      />
    )
  ) : (
    // Placeholder until the real screenshot / video is added in the data file.
    <div
      className="absolute inset-0 grid place-items-center"
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, color-mix(in oklab, var(--p-border) 55%, transparent) 0 1px, transparent 1px 14px)",
      }}
    >
      <div className="flex flex-col items-center gap-3 px-6 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full border border-(--p-border) bg-(--p-elevated) text-(--p-accent)">
          {item.kind === "video" ? <Play className="h-5 w-5" aria-hidden="true" /> : <ImageGlyph className="h-5 w-5" aria-hidden="true" />}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-(--p-muted)">
          {item.kind === "video" ? "Demo video coming soon" : "Screenshot coming soon"}
        </span>
      </div>
    </div>
  );

  if (isPhone) {
    return (
      <div className="mx-auto w-full max-w-[260px] rounded-[2.25rem] border border-(--p-border) bg-(--p-elevated) p-2.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
        <div className={`relative overflow-hidden rounded-[1.75rem] bg-(--p-bg) ${aspect ? "" : "aspect-[9/16]"}`} style={aspect}>
          <span aria-hidden="true" className="absolute left-1/2 top-2 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-(--p-elevated)" />
          {media}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-(--p-border) bg-(--p-elevated) shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-1.5 border-b border-(--p-border) px-4 py-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-(--p-border)" />
        <span className="h-2.5 w-2.5 rounded-full bg-(--p-border)" />
        <span className="h-2.5 w-2.5 rounded-full bg-(--p-border)" />
      </div>
      {item.minWidth ? (
        // Wide screenshot: scrolls sideways on phones instead of shrinking to unreadable.
        <div className="overflow-x-auto overscroll-x-contain">
          <div className="relative bg-(--p-bg)" style={{ ...aspect, minWidth: item.minWidth }}>
            {media}
          </div>
        </div>
      ) : (
        <div className={`relative bg-(--p-bg) ${aspect ? "" : "aspect-[16/10]"}`} style={aspect}>
          {media}
        </div>
      )}
    </div>
  );
}

export default function PitchView({ pitch }: { pitch: Pitch }) {
  const wa = whatsappLink(pitch.cta.whatsappMessage);
  const mail = emailLink(pitch.cta.emailSubject);
  const prepared = formatPitchDate(pitch.preparedOn);

  return (
    <div style={themeVars(pitch.theme)} className="relative isolate min-h-screen overflow-x-clip">
      <ScrollProgress />
      <PitchHeader label={`Proposal · ${pitch.clientType}`} whatsappHref={wa} />

      <main id="main-content">
        {/* ─── HERO ─────────────────────────────────────────────── */}
        <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-4 pb-14 pt-28 sm:px-6 sm:pb-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(55% 45% at 85% 12%, color-mix(in oklab, var(--p-glow) 30%, transparent), transparent 70%), radial-gradient(45% 40% at 10% 85%, color-mix(in oklab, var(--p-accent) 16%, transparent), transparent 70%)",
            }}
          />
          {/* Scent rings: slow, quiet motif top-right. */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[640px] w-[640px] sm:-right-24 sm:-top-24">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="pitch-ring absolute rounded-full border border-(--p-text)/10"
                style={{ inset: `${i * 60}px`, animationDelay: `${i * 0.6}s` }}
              />
            ))}
          </div>

          <div className={container}>
            <p className="pitch-rise mb-8 inline-flex items-center gap-2.5 rounded-full border border-(--p-border) bg-(--p-surface)/70 px-4 py-2 text-xs text-(--p-text-2) backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-(--p-accent)" aria-hidden="true" />
              {pitch.hero.eyebrow}
            </p>
            <h1
              className="pitch-rise max-w-5xl font-display text-[2.9rem] leading-[0.98] text-(--p-text) sm:text-7xl lg:text-[6.5rem]"
              style={{ animationDelay: "120ms" }}
            >
              <Emphasis text={pitch.hero.headline} />
            </h1>
            <p
              className="pitch-rise mt-8 max-w-2xl text-lg leading-relaxed text-(--p-text-2) sm:text-xl"
              style={{ animationDelay: "240ms" }}
            >
              {pitch.hero.subhead}
            </p>
            <ul className="pitch-rise mt-8 flex flex-wrap gap-2" style={{ animationDelay: "360ms" }}>
              {pitch.hero.chips.map((chip) => (
                <li key={chip} className="rounded-full border border-(--p-border) px-3.5 py-1.5 text-xs text-(--p-text-2) sm:text-sm">
                  {chip}
                </li>
              ))}
            </ul>

            <div
              className="pitch-rise mt-14 flex flex-col gap-4 border-t border-(--p-border) pt-6 text-xs text-(--p-muted) sm:flex-row sm:items-center sm:justify-between"
              style={{ animationDelay: "480ms" }}
            >
              <p className="font-mono uppercase tracking-[0.18em] sm:tracking-[0.25em]">
                Prepared by Locallify · <span className="whitespace-nowrap">{prepared}</span>
              </p>
              <a href="#today" className="inline-flex items-center gap-2 font-mono uppercase tracking-[0.25em] hover:text-(--p-text)">
                Scroll to read <ArrowDown className="pitch-bob h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* ─── 01 WHERE YOU ARE TODAY ──────────────────────────── */}
        <section id="today" className={`${section} scroll-mt-16 border-t border-(--p-border)`}>
          <div className={`${container} grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20`}>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading index={1} title={pitch.today.title} intro={pitch.today.intro} />
            </div>
            <ol className="divide-y divide-(--p-border) border-y border-(--p-border)">
              {pitch.today.problems.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.05} className="flex gap-5 py-7 sm:gap-6 sm:py-8">
                  <span className="w-7 shrink-0 pt-1 font-mono text-xs text-(--p-muted)">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="flex items-center gap-3 text-lg font-semibold text-(--p-text) sm:text-xl">
                      <PitchIconGlyph name={p.icon} className="h-5 w-5 shrink-0 text-(--p-glow)" />
                      {p.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-(--p-text-2)">{p.detail}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ─── 02 WHAT WE WILL BUILD ───────────────────────────── */}
        <section className={`${section} border-t border-(--p-border) bg-(--p-surface)/40`}>
          <div className={container}>
            <SectionHeading index={2} title={pitch.build.title} intro={pitch.build.intro} />
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pitch.build.features.map((f, i) => (
                <Reveal
                  as="article"
                  key={f.title}
                  delay={(i % 4) * 0.06}
                  className="group relative flex flex-col rounded-3xl border border-(--p-border) bg-(--p-surface) p-6 transition-colors duration-300 hover:border-(--p-accent)/40"
                >
                  <div className="mb-8 flex items-start justify-between gap-3">
                    <IconTile card={f} />
                    {f.badge && (
                      <span className="rounded-full border border-(--p-glow)/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-(--p-glow)">
                        {f.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold leading-snug text-(--p-text)">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-(--p-text-2)">{f.detail}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 03 HOW IT WORKS ─────────────────────────────────── */}
        <section className={`${section} border-t border-(--p-border)`}>
          <div className={container}>
            <SectionHeading index={3} title={pitch.flow.title} intro={pitch.flow.intro} center />
            <div className="mx-auto mt-16 max-w-2xl">
              <FlowLine>
                <ol className="relative space-y-10 sm:space-y-12">
                  {pitch.flow.steps.map((step, i) => (
                    <Reveal as="li" key={step.title} className="flex gap-5 sm:gap-7">
                      <span className="relative">
                        <IconTile card={step} size="lg" />
                        <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-(--p-accent) font-mono text-[10px] font-bold text-(--p-on-accent)">
                          {i + 1}
                        </span>
                      </span>
                      <div className="pt-1 sm:pt-2">
                        <h3 className="text-lg font-semibold text-(--p-text) sm:text-xl">{step.title}</h3>
                        <p className="mt-2 leading-relaxed text-(--p-text-2)">{step.detail}</p>
                        {step.note && (
                          <p className="mt-3 inline-flex rounded-full bg-(--p-accent)/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-(--p-accent)">
                            {step.note}
                          </p>
                        )}
                      </div>
                    </Reveal>
                  ))}
                </ol>
              </FlowLine>
            </div>
          </div>
        </section>

        {/* ─── 04 SEE IT WORKING ───────────────────────────────── */}
        <section className={`${section} border-t border-(--p-border) bg-(--p-surface)/40`}>
          <div className={container}>
            <SectionHeading index={4} title={pitch.demo.title} intro={pitch.demo.intro} />
            <div className="mt-14 grid gap-14 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-20">
              {pitch.demo.items.map((item, i) => {
                const layout = demoLayout(item);
                const side = layout === "side";
                return (
                  <Reveal key={`${item.title}-${i}`} delay={(i % 2) * 0.08} className={`min-w-0 ${demoSpan[layout]}`}>
                    <figure className={`min-w-0 ${side ? "lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-14" : ""}`}>
                      <DemoFrame item={item} />
                      <figcaption
                        className={
                          side
                            ? "mt-5 lg:mt-0"
                            : item.frame === "phone"
                              ? "mx-auto mt-5 max-w-[300px] text-center"
                              : "mt-5 max-w-3xl"
                        }
                      >
                        <p className={side ? "font-display text-3xl leading-tight text-(--p-text) sm:text-4xl" : "font-semibold text-(--p-text)"}>
                          {item.title}
                        </p>
                        <p className={`leading-relaxed text-(--p-text-2) ${side ? "mt-4 text-base sm:text-lg" : "mt-1 text-sm"}`}>
                          {item.caption}
                        </p>
                        {item.minWidth && (
                          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-(--p-muted) lg:hidden">
                            Swipe the image sideways to see the full flow →
                          </p>
                        )}
                      </figcaption>
                    </figure>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── 05 WHAT CHANGES ─────────────────────────────────── */}
        <section className={`${section} border-t border-(--p-border)`}>
          <div className={container}>
            <SectionHeading index={5} title={pitch.results.title} intro={pitch.results.intro} />
            <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-(--p-border) bg-(--p-border) sm:grid-cols-2 lg:grid-cols-3">
              {pitch.results.outcomes.map((o, i) => (
                <Reveal key={o.title} delay={(i % 3) * 0.06} className="bg-(--p-bg) p-7 sm:p-9">
                  <PitchIconGlyph name={o.icon} className="h-7 w-7 text-(--p-accent)" />
                  <h3 className="mt-8 font-display text-3xl leading-tight text-(--p-text)">{o.title}</h3>
                  <p className="mt-3 leading-relaxed text-(--p-text-2)">{o.detail}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 06 HOW WE'LL DO IT ──────────────────────────────── */}
        <section className={`${section} border-t border-(--p-border) bg-(--p-surface)/40`}>
          <div className={container}>
            <SectionHeading index={6} title={pitch.plan.title} intro={pitch.plan.intro} />
            <ol className="relative mt-14 grid gap-4 lg:grid-cols-3">
              {pitch.plan.phases.map((phase, i) => (
                <Reveal
                  as="li"
                  key={phase.label}
                  delay={i * 0.08}
                  className="relative flex flex-col rounded-3xl border border-(--p-border) bg-(--p-surface) p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs uppercase tracking-[0.25em] text-(--p-accent)">{phase.label}</span>
                    {phase.duration && (
                      <span className="rounded-full border border-(--p-border) px-2.5 py-1 text-[11px] text-(--p-muted)">{phase.duration}</span>
                    )}
                  </div>
                  {/* Progress pips: how far along the plan this phase sits. */}
                  <div className="mt-5 flex gap-1.5" aria-hidden="true">
                    {pitch.plan.phases.map((_, j) => (
                      <span key={j} className={`h-1 flex-1 rounded-full ${j <= i ? "bg-(--p-accent)" : "bg-(--p-border)"}`} />
                    ))}
                  </div>
                  <h3 className="mt-7 font-display text-3xl leading-tight text-(--p-text)">{phase.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-(--p-text-2)">{phase.summary}</p>
                  <ul className="mt-6 space-y-3 border-t border-(--p-border) pt-6">
                    {phase.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-(--p-text)">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-(--p-accent)" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ─── LET'S TALK ──────────────────────────────────────── */}
        <section className={`${section} border-t border-(--p-border)`}>
          <div className={container}>
            <Reveal className="relative overflow-hidden rounded-[2rem] border border-(--p-border) bg-(--p-surface) px-6 py-16 text-center sm:px-12 sm:py-24">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(60% 70% at 50% 0%, color-mix(in oklab, var(--p-glow) 22%, transparent), transparent 70%), radial-gradient(50% 60% at 50% 110%, color-mix(in oklab, var(--p-accent) 14%, transparent), transparent 70%)",
                }}
              />
              <div className="relative">
                <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-(--p-muted)">Next step</p>
                <h2 className="font-display text-5xl leading-none text-(--p-text) sm:text-7xl">
                  <Emphasis text={`*${pitch.cta.title}*`} />
                </h2>
                <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-(--p-text-2) sm:text-lg">{pitch.cta.body}</p>
                <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="pitch-whatsapp"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-(--p-accent) px-7 py-4 text-base font-semibold text-(--p-on-accent) transition-transform hover:scale-[1.02] active:scale-95"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    WhatsApp {CONTACT.phoneDisplay}
                  </a>
                  <a
                    href={mail}
                    data-cta="pitch-email"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full border border-(--p-border) bg-(--p-bg)/60 px-7 py-4 text-base font-semibold text-(--p-text) transition-colors hover:border-(--p-text-2)"
                  >
                    <Mail className="h-5 w-5" aria-hidden="true" />
                    {CONTACT.email}
                  </a>
                </div>
                <p className="mt-10 text-xs text-(--p-muted)">
                  Prepared by Locallify · Silchar, India
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}

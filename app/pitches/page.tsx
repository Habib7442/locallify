import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { constructMetadata } from "@/lib/seo";
import { pitches } from "@/content/pitches";
import PitchHeader from "@/components/pitches/PitchHeader";
import { Reveal } from "@/components/pitches/motion";
import { formatPitchDate, themeVars, whatsappLink } from "@/components/pitches/theme";

export const metadata = constructMetadata({
  title: "Proposals · Locallify",
  description: "Proposals prepared by Locallify for our clients.",
  alternates: { canonical: "/pitches" },
  noIndex: true,
});

// The index uses the newest pitch's palette so it feels of a piece with the pitches themselves.
const indexTheme = pitches[0]?.theme ?? {
  bg: "#0A0A0E",
  surface: "#14141A",
  elevated: "#1C1C24",
  border: "#2A2A36",
  accent: "#0066FF",
  onAccent: "#FFFFFF",
  glow: "#FF5C28",
  text: "#EFEFF2",
  textSecondary: "#B4B4BE",
  textMuted: "#7F7F8A",
};

export default function PitchesIndexPage() {
  return (
    <div style={themeVars(indexTheme)} className="relative isolate min-h-screen overflow-x-clip">
      <PitchHeader whatsappHref={whatsappLink("Hi Locallify, I'd like to talk about a proposal.")} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]"
        style={{
          background:
            "radial-gradient(50% 60% at 85% 0%, color-mix(in oklab, var(--p-glow) 22%, transparent), transparent 70%)",
        }}
      />

      <main id="main-content" className="px-4 pb-24 pt-36 sm:px-6 sm:pt-44">
        <div className="container mx-auto max-w-6xl">
          <p className="pitch-rise mb-5 font-mono text-[11px] uppercase tracking-[0.3em] text-(--p-muted)">
            Locallify · Proposals
          </p>
          <h1 className="pitch-rise max-w-3xl font-display text-5xl leading-[1.02] text-(--p-text) sm:text-7xl" style={{ animationDelay: "100ms" }}>
            Plans we&apos;ve drawn up for <em className="italic text-(--p-accent)">our clients.</em>
          </h1>
          <p className="pitch-rise mt-6 max-w-xl text-lg leading-relaxed text-(--p-text-2)" style={{ animationDelay: "200ms" }}>
            Each one shows what we&apos;ll build, how it works, and how we&apos;ll roll it out. Open yours to read it.
          </p>

          <ul className="mt-16 grid gap-5 md:grid-cols-2">
            {pitches.map((pitch, i) => (
              <Reveal as="li" key={pitch.slug} delay={i * 0.06}>
                <Link
                  href={`/pitches/${pitch.slug}`}
                  style={{ "--c-accent": pitch.theme.accent, "--c-glow": pitch.theme.glow } as React.CSSProperties}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-(--p-border) bg-(--p-surface) p-7 transition-colors duration-300 hover:border-(--c-accent)/50 sm:p-9"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
                    style={{ background: "var(--c-glow)" }}
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <span className="rounded-full border border-(--c-accent)/40 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-(--c-accent)">
                      {pitch.tag}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-(--p-muted) transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--c-accent)"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="relative mt-12 font-display text-3xl leading-tight text-(--p-text) sm:text-4xl">
                    {pitch.clientType}
                  </h2>
                  <p className="relative mt-2 text-sm text-(--p-muted)">{pitch.industry}</p>
                  <p className="relative mt-6 leading-relaxed text-(--p-text-2)">{pitch.summary}</p>
                  <p className="relative mt-auto pt-8 font-mono text-[10px] uppercase tracking-[0.25em] text-(--p-muted)">
                    {pitch.location} · {formatPitchDate(pitch.preparedOn)}
                  </p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

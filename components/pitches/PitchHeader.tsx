import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "./icons";

/**
 * Minimal header for pitch pages: logo and one "Let's talk" button.
 * The main site nav is deliberately left out — these pages are shared
 * one-to-one with clients and aren't part of the public site.
 */
export default function PitchHeader({ label, whatsappHref }: { label?: string; whatsappHref: string }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-(--p-border)/70 bg-(--p-bg)/75 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <Link href="/" aria-label="Locallify home" className="shrink-0">
            <Image src="/locallify_dark.svg" alt="Locallify" width={140} height={40} className="h-6 w-auto sm:h-7" />
          </Link>
          {label && (
            <span className="hidden truncate border-l border-(--p-border) pl-4 font-mono text-[10px] uppercase tracking-[0.25em] text-(--p-muted) md:inline">
              {label}
            </span>
          )}
        </div>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="pitch-header"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-(--p-accent)/40 px-4 py-2 text-sm font-semibold text-(--p-text) transition-colors hover:bg-(--p-accent) hover:text-(--p-on-accent)"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Let&apos;s talk
        </a>
      </div>
    </header>
  );
}

import type { CSSProperties } from "react";
import type { PitchTheme } from "@/content/pitches/types";
import { CONTACT } from "@/lib/site-config";

/** Turns a pitch theme into CSS variables; components read them as bg-(--p-bg) etc. */
export function themeVars(t: PitchTheme): CSSProperties {
  return {
    "--p-bg": t.bg,
    "--p-surface": t.surface,
    "--p-elevated": t.elevated,
    "--p-border": t.border,
    "--p-accent": t.accent,
    "--p-on-accent": t.onAccent,
    "--p-glow": t.glow,
    "--p-text": t.text,
    "--p-text-2": t.textSecondary,
    "--p-muted": t.textMuted,
    backgroundColor: t.bg,
    color: t.text,
  } as CSSProperties;
}

// Pitch links always go to the main business line, independent of the
// NEXT_PUBLIC_WHATSAPP_NUMBER override used elsewhere.
const WHATSAPP_DIGITS = CONTACT.phone.replace(/\D/g, "");

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

export function emailLink(subject: string) {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;
}

export function formatPitchDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

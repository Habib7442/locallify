/**
 * Shape of one client pitch. Every word shown on /pitches and
 * /pitches/[slug] comes from an entry of this type — the page components
 * hold layout only. To add a pitch: copy an existing file in this folder,
 * change the content, and register it in ./index.ts.
 */

/** Icon names the pitch pages know how to draw (see components/pitches/icons.ts). */
export type PitchIcon =
  | "megaphone"
  | "database"
  | "whatsapp"
  | "chat"
  | "bot"
  | "bell"
  | "users"
  | "package"
  | "chart"
  | "workflow"
  | "phone"
  | "inbox"
  | "clock"
  | "sparkles"
  | "zap"
  | "trending"
  | "shield"
  | "layers"
  | "repeat"
  | "shuffle"
  | "sheet"
  | "user-check"
  | "timer"
  | "list"
  | "pointer"
  | "route"
  | "search"
  | "eye"
  | "droplet";

export interface PitchTheme {
  /** Page background. */
  bg: string;
  /** Cards and panels. */
  surface: string;
  /** Raised elements inside cards (icon tiles, chips). */
  elevated: string;
  /** Hairlines and card borders. */
  border: string;
  /** Main highlight colour: buttons, numbers, icons. */
  accent: string;
  /** Text colour used on top of `accent` (buttons). */
  onAccent: string;
  /** Second, quieter colour used in background glows and gradients. */
  glow: string;
  text: string;
  textSecondary: string;
  textMuted: string;
}

export interface PitchCard {
  icon: PitchIcon;
  title: string;
  detail: string;
  /** Small label on the card, e.g. "Later" for a phase-3 feature. */
  badge?: string;
}

export interface PitchFlowStep {
  icon: PitchIcon;
  title: string;
  detail: string;
  /** Optional short note shown under the step, e.g. "Under 10 seconds". */
  note?: string;
}

/**
 * One slot in "See it working". Leave `src` empty to show a placeholder
 * frame until the real screenshot or video is ready. Files go in
 * /public/pitches/<slug>/ and `src` is "/pitches/<slug>/<file>".
 */
export interface PitchDemoItem {
  kind: "image" | "video";
  /** "phone" draws a tall phone-shaped frame; "desktop" a wide browser frame. */
  frame: "phone" | "desktop";
  title: string;
  caption: string;
  src?: string;
  /** Video only: still image shown before it plays. */
  poster?: string;
  /** Image only: describe the screenshot for screen readers. */
  alt?: string;
  /**
   * Pixel size of the file. When set, the frame takes the file's real
   * shape, so nothing is cropped. Without it the frame is 16:10 (desktop)
   * or 9:16 (phone).
   */
  width?: number;
  height?: number;
  /**
   * For very wide screenshots (e.g. a long flow): on small screens the
   * image keeps at least this many pixels of width and scrolls sideways,
   * so its labels stay readable on a phone.
   */
  minWidth?: number;
  /**
   * How the slot sits on large screens. "full": full width, caption below
   * (default). "side": image on the left, caption beside it (suits
   * squarish screenshots). "wide"/"narrow": two-thirds / one-third of a row.
   * Defaults to "narrow" for phone frames and "full" for desktop frames.
   */
  layout?: "full" | "side" | "wide" | "narrow";
}

export interface PitchPhase {
  label: string;
  title: string;
  summary: string;
  items: string[];
  /** Optional, e.g. "2–3 weeks". Hidden when empty. */
  duration?: string;
}

export interface Pitch {
  slug: string;
  /** Who it's for, as the client would describe themselves. */
  clientType: string;
  industry: string;
  /** Where the client is based. */
  location: string;
  /** Short tag for the card, e.g. "CRM + Automation". */
  tag: string;
  /** One line for the /pitches card. */
  summary: string;
  /** ISO date (YYYY-MM-DD) the pitch was prepared. */
  preparedOn: string;
  theme: PitchTheme;

  /** Browser tab title and link-preview text (WhatsApp shows these). */
  meta: { title: string; description: string };

  hero: {
    eyebrow: string;
    /** The one strong line. Wrap a phrase in *asterisks* to set it in the accent italic. */
    headline: string;
    subhead: string;
    /** Up to four short facts under the headline, e.g. "Fragrance oils & oud". */
    chips: string[];
  };

  today: {
    title: string;
    intro: string;
    problems: PitchCard[];
  };

  build: {
    title: string;
    intro: string;
    features: PitchCard[];
  };

  flow: {
    title: string;
    intro: string;
    steps: PitchFlowStep[];
  };

  demo: {
    title: string;
    intro: string;
    items: PitchDemoItem[];
  };

  results: {
    title: string;
    intro: string;
    outcomes: PitchCard[];
  };

  plan: {
    title: string;
    intro: string;
    phases: PitchPhase[];
  };

  cta: {
    title: string;
    body: string;
    /** Pre-filled WhatsApp message. */
    whatsappMessage: string;
    emailSubject: string;
  };
}

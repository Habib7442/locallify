import type { Pitch } from "./types";
import { dubaiFragranceCrm } from "./dubai-fragrance-crm";

/**
 * Every pitch shown on /pitches, newest first. To add one: create a file
 * like ./dubai-fragrance-crm.ts, import it here and add it to this list.
 * Screenshots for a pitch go in /public/pitches/<slug>/.
 */
export const pitches: Pitch[] = [dubaiFragranceCrm];

export function getPitch(slug: string): Pitch | undefined {
  return pitches.find((p) => p.slug === slug);
}

export type { Pitch } from "./types";

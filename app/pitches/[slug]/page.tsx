import { notFound } from "next/navigation";
import { constructMetadata } from "@/lib/seo";
import { getPitch, pitches } from "@/content/pitches";
import PitchView from "@/components/pitches/PitchView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return pitches.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const pitch = getPitch(slug);
  if (!pitch) return {};
  return constructMetadata({
    title: pitch.meta.title,
    description: pitch.meta.description,
    alternates: { canonical: `/pitches/${pitch.slug}` },
    // Shared one-to-one with clients; kept out of search (also sent as an
    // X-Robots-Tag header in next.config.ts and left out of the sitemap).
    noIndex: true,
  });
}

export default async function PitchPage({ params }: PageProps) {
  const { slug } = await params;
  const pitch = getPitch(slug);
  if (!pitch) notFound();
  return <PitchView pitch={pitch} />;
}

import type { Metadata } from 'next';
import { parables } from '@/data/parables';

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = parables.find(x => x.slug === params.slug);
  if (!p) return { title: 'Parable not found', robots: { index: false, follow: false } };
  const references = Object.entries(p.gospels).map(([gospel, ref]) => gospel[0].toUpperCase() + gospel.slice(1) + ' ' + ref).join('; ');
  const title = p.title + ' — Parables of Jesus';
  const description = 'Read ' + p.title + ' (' + references + ') and compare interpretive perspectives informed by Integral Christianity.';
  const canonical = '/parable/' + p.slug;
  return { title, description, alternates: { canonical }, openGraph: {title, description, url: canonical, ...(p.imageUrl ? { images: [p.imageUrl] } : {})}, twitter: {card: 'summary', title, description} };
}
export default function ParableLayout({children}: {children: React.ReactNode}) { return <>{children}</>; }

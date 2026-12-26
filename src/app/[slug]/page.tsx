import type { Metadata } from 'next';
import Section from '@/components/sections';
import { config, toml } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

/** Every section has an address of its own as well, except the first one, which is the homepage. */
export const generateStaticParams = () => config.navigation.slice(1).map(({ target }) => ({ slug: target }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { title, description } = toml<{ title: string; description?: string }>(`${slug}.toml`);
  return { title, ...(description && { description }), alternates: { canonical: `/${slug}/` } };
}

export default async function Page({ params }: Props) {
  return <Section target={(await params).slug} />;
}

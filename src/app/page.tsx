import type { Metadata } from 'next';
import Section, { Affiliations } from '@/components/sections';
import { config } from '@/lib/content';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      {config.navigation.map(({ target }) => <Section key={target} target={target} />)}
      <Affiliations />
    </>
  );
}

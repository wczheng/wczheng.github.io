'use client';

import { useState } from 'react';
import type { Link } from '@/lib/content';

/** The links of a paper or project, and behind them what opens in place. */
export default function Links({ links, abstract, bibtex }: { links: Link[]; abstract?: string; bibtex?: string }) {
  const [open, setOpen] = useState('');
  const [copied, setCopied] = useState(false);
  const toggle = (name: string) => <button aria-expanded={open === name} onClick={() => setOpen(open === name ? '' : name)}>{name}</button>;
  const copy = async () => {
    await navigator.clipboard.writeText(bibtex!);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <>
      <p className="links">
        {links.map(({ label, url }) => <a key={label} href={url}>{label}</a>)}
        {abstract && toggle('Abstract')}
        {bibtex && toggle('BibTeX')}
      </p>
      {open === 'Abstract' && <p className="more">{abstract}</p>}
      {open === 'BibTeX' && <pre className="more"><button onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>{bibtex}</pre>}
    </>
  );
}

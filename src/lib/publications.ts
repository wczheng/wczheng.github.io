import { config, read } from './content';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const bibtexParse = require('bibtex-parse-js');

interface Entry {
  entryType: string;
  citationKey: string;
  entryTags: Record<string, string>;
}

export interface Publication {
  id: string;
  title: string;
  authors: { name: string; me: boolean; equal: boolean; corresponding: boolean }[];
  venue: string;
  description: string;
  abstract: string;
  preview: string; // a picture in public/previews
  url: string;
  doi: string;
  code: string;
  bibtex: string;
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const OURS = ['preview', 'description', 'keywords', 'code', 'display_order']; // fields that are not part of the citation

/** A field as plain text: \emph{x} and {x} become x, ~ becomes a space, \cite{x} goes. */
const clean = (value = '') =>
  value
    .replace(/\\cite\{[^}]*\}/g, '')
    .replace(/\\(emph|text\w+)\s*(?=\{)/g, '')
    .replace(/\\([a-z]+|.)/gi, '$1')
    .replace(/[{}]/g, '')
    .replace(/[~\s]+/g, ' ')
    .trim();

/** In the author field, * marks the corresponding author and # equal contribution. */
function author(raw: string) {
  const [last, first] = clean(raw.replace(/[*#]/g, '')).split(',').map(part => part.trim());
  const name = first ? `${first} ${last}` : last;
  return { name, me: name === config.author.name, equal: raw.includes('#'), corresponding: raw.includes('*') };
}

function citation({ entryType, citationKey, entryTags }: Entry) {
  const fields = Object.entries(entryTags).filter(([key]) => !OURS.includes(key.toLowerCase()));
  return `@${entryType}{${citationKey},\n${fields.map(([key, value]) => `  ${key} = {${key === 'author' ? value.replace(/[*#]/g, '') : value}}`).join(',\n')}\n}`;
}

export function publications(file: string): Publication[] {
  const order = ({ entryTags: t }: Entry) => [Number(t.display_order ?? Infinity), -Number(t.year), -MONTHS.indexOf((t.month ?? '').slice(0, 3).toLowerCase())];
  const entries: Entry[] = bibtexParse.toJSON(read(file));
  return entries
    .map(entry => ({ entry, key: order(entry) }))
    .sort((a, b) => a.key.map((k, i) => (k === b.key[i] ? 0 : k - b.key[i])).find(Boolean) ?? 0)
    .map(({ entry }) => {
      const t = entry.entryTags;
      return {
        id: entry.citationKey,
        title: clean(t.title),
        authors: t.author.split(/\sand\s/).map(author),
        venue: [clean(t.booktitle ?? t.journal), t.year].join(', '),
        description: clean(t.description),
        abstract: clean(t.abstract),
        preview: t.preview,
        url: t.url,
        doi: t.doi,
        code: t.code,
        bibtex: citation(entry),
      };
    });
}

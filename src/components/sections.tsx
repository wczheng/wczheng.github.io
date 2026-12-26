import Markdown from 'react-markdown';
import { read, toml, type Link } from '@/lib/content';
import { publications } from '@/lib/publications';
import Links from './Links';

type Props = { target: string }; // content/<target>.toml, and the anchor of the section

interface Row {
  date?: string;
  content: string;
}

const Rows = ({ rows }: { rows: Row[] }) => (
  <ul className="rows">
    {rows.map(({ date, content }) => (
      <li key={content}>
        {date && <span>{date}</span>}
        <Markdown>{content}</Markdown>
      </li>
    ))}
  </ul>
);

function About({ target }: Props) {
  const { title } = toml<{ title: string }>(`${target}.toml`);
  const { news } = toml<{ news: Row[] }>('news.toml');
  return (
    <>
      <section id={target}>
        <h2>{title}</h2>
        <div className="text"><Markdown>{read('bio.md')}</Markdown></div>
      </section>
      <section id="news">
        <h2>News</h2>
        <Rows rows={news.map(({ date, content }) => ({ date: new Date(`${date}-15`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }), content }))} />
      </section>
    </>
  );
}

function Publications({ target }: Props) {
  const { title, source } = toml<{ title: string; source: string }>(`${target}.toml`);
  return (
    <section id={target}>
      <h2>{title}<span><sup>*</sup> Equal contribution&ensp; <sup>†</sup> Corresponding author</span></h2>
      {publications(source).map(({ id, title, authors, venue, description, abstract, preview, url, doi, code, bibtex }) => (
        <article key={id} id={id}>
          <a className="preview" href={url} tabIndex={-1} aria-hidden="true"><img src={`/previews/${preview}`} width={720} height={480} loading="lazy" alt="" /></a>
          <div>
            <h3><a href={url}>{title}</a></h3>
            <p className="by">
              {authors.map(({ name, me, equal, corresponding }, k) => (
                <span key={name}>{k > 0 && ', '}{me ? <b>{name}</b> : name}{equal && <sup>*</sup>}{corresponding && <sup>†</sup>}</span>
              ))}
            </p>
            <p className="at">{venue}</p>
            <p className="says">{description}</p>
            <Links links={[{ label: 'Project', url }, { label: 'Paper', url: `https://doi.org/${doi}` }, { label: 'Code', url: code }]} abstract={abstract} bibtex={bibtex} />
          </div>
        </article>
      ))}
    </section>
  );
}

interface Project {
  title: string;
  subtitle: string;
  date: string;
  image: string;
  image_alt: string;
  image_link: string;
  content: string;
  tags: string[];
  links: Link[];
}

function Projects({ target }: Props) {
  const { title, items } = toml<{ title: string; items: Project[] }>(`${target}.toml`);
  return (
    <section id={target}>
      <h2>{title}</h2>
      {items.map(({ title, subtitle, date, image, image_alt, image_link, content, tags, links }) => (
        <article key={title}>
          <a className="preview" href={image_link}><img src={image} loading="lazy" alt={image_alt} /></a>
          <div>
            <h3><a href={links[0].url}>{title}</a><span>{date}</span></h3>
            <p className="at">{subtitle}</p>
            <div className="says"><Markdown>{content}</Markdown></div>
            <p className="by">{tags.join(' · ')}</p>
            <Links links={links} />
          </div>
        </article>
      ))}
    </section>
  );
}

function List({ target }: Props) {
  const { title, items } = toml<{ title: string; items: Row[] }>(`${target}.toml`);
  return (
    <section id={target}>
      <h2>{title}</h2>
      <Rows rows={items} />
    </section>
  );
}

export function Affiliations() {
  const { title, items } = toml<{ title: string; items: { name: string; logo: string; height: number }[] }>('affiliations.toml');
  return (
    <section>
      <h2>{title}</h2>
      <ul className="places">{items.map(({ name, logo, height }) => <li key={name}><img src={logo} style={{ height }} alt={name} title={name} /></li>)}</ul>
    </section>
  );
}

const TYPES = { about: About, publication: Publications, project: Projects, list: List };

/** The section for one entry of the navigation: the `type` in content/<target>.toml says how it looks. */
export default function Section({ target }: Props) {
  const Type = TYPES[toml<{ type: keyof typeof TYPES }>(`${target}.toml`).type];
  return <Type target={target} />;
}

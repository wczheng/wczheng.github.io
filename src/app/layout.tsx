import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Link from 'next/link';
import Nav from '@/components/Nav';
import { config, toml } from '@/lib/content';
import './globals.css';

const geist = localFont({ src: './fonts/geist.woff2', weight: '100 900', variable: '--geist' });
const { site, author, social, navigation } = config;

export const metadata: Metadata = {
  metadataBase: new URL('https://wczheng.github.io'),
  title: { default: site.title, template: `%s | ${site.title}` },
  description: site.description,
  keywords: [author.name, 'PhD', 'Research', author.institution],
  authors: [{ name: author.name }],
  creator: author.name,
  publisher: author.name,
  icons: { icon: site.favicon },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: site.title,
    description: site.description,
    siteName: `${author.name}'s Academic Website`,
  },
};

/** The profile stays in place on the left, the sections pass on the right. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { interests } = toml<{ interests: string[] }>('about.toml');
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <header className="profile">
          <img className="photo" src={author.avatar} width={640} height={640} alt={author.name} />
          <div className="name">
            <h1><Link href="/">{author.name}</Link></h1>
            <p>{author.title}</p>
            <p>{author.institution}</p>
            <p>{social.location}</p>
          </div>
          <p className="links">
            <a href={`mailto:${social.email}`}>Email</a>
            <a href={social.google_scholar}>Scholar</a>
            <a href={social.github}>GitHub</a>
            <a href={social.orcid}>ORCID</a>
          </p>
          <div className="interests">
            <h2>Research Interests</h2>
            <ul>{interests.map(interest => <li key={interest}>{interest}</li>)}</ul>
          </div>
          <Nav items={navigation} />
        </header>
        <div className="content">
          <main>{children}</main>
          <footer>
            <p>Last updated {site.last_updated}</p>
            <p>Built with <a href="https://github.com/xyjoey/PRISM">PRISM</a></p>
            <details>
              <summary>Image credits</summary>
              The pictures of DriveMA and FluidTest are from the Waymo Open Dataset. This publication was made using the Waymo Open Dataset, provided by Waymo LLC under the Waymo Dataset License Agreement
              for Non-Commercial Use, available at <a href="https://waymo.com/open/terms">waymo.com/open/terms</a>, and your access and use of such work are governed by the terms and conditions therein.
            </details>
          </footer>
        </div>
      </body>
    </html>
  );
}

import fs from 'fs';
import path from 'path';
import { parse } from 'smol-toml';

/** Everything the site says stands in content/. A file that is missing or broken stops the build. */
export const read = (file: string) => fs.readFileSync(path.join(process.cwd(), 'content', file), 'utf-8');
export const toml = <T>(file: string) => parse(read(file)) as T;

export interface Link {
  label: string;
  url: string;
}

interface Config {
  site: { title: string; description: string; favicon: string; last_updated: string };
  author: { name: string; title: string; institution: string; avatar: string };
  social: { email: string; location: string; google_scholar: string; orcid: string; github: string };
  navigation: { title: string; target: string }[];
}

export const config = toml<Config>('config.toml');

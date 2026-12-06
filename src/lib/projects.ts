import type { CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Track = 'ai' | 'appsec' | 'web3' | 'backend';

export const TRACKS = ['ai', 'appsec', 'web3', 'backend'] as const;

export const TRACK_LABELS: Record<Track, string> = {
  ai: 'AI',
  appsec: 'AppSec',
  web3: 'Web3',
  backend: 'Backend',
};

export const isTrack = (value: string | null | undefined): value is Track =>
  value === 'ai' || value === 'appsec' || value === 'web3' || value === 'backend';

export const isNamedPrivate = (project: Project): boolean =>
  project.data.visibility === 'named-private' || project.data.repo_private;

export const isFeatured = (project: Project): boolean =>
  project.data.featured === true && project.data.featuredOrder > 0;

export const byFeaturedOrder = (a: Project, b: Project) =>
  a.data.featuredOrder - b.data.featuredOrder || b.data.date.getTime() - a.data.date.getTime();

export const byDateDesc = (a: Project, b: Project) => b.data.date.getTime() - a.data.date.getTime();

/** Featured projects in display order. Throws at build time if any of `needed` are missing. */
export function featuredProjects(all: Project[], needed = 0): Project[] {
  const featured = all.filter(isFeatured).sort(byFeaturedOrder);
  if (needed > 0 && featured.length < needed) {
    throw new Error(
      `Expected at least ${needed} featured projects with featuredOrder set; found ${featured.length}.`,
    );
  }
  return featured;
}

export const homeFeatured = (all: Project[]): Project[] =>
  featuredProjects(all, 4).filter((p) => p.data.featuredOrder <= 4);

export const projectsFeatured = (all: Project[]): Project[] =>
  featuredProjects(all, 6).filter((p) => p.data.featuredOrder <= 6);

export const inTrack = (project: Project, track: Track): boolean =>
  project.data.track.includes(track);

export const trackedProjects = (all: Project[], track: Track): Project[] =>
  all.filter((p) => p.data.show_tile && inTrack(p, track)).sort((a, b) => {
    const af = isFeatured(a) ? a.data.featuredOrder : Number.POSITIVE_INFINITY;
    const bf = isFeatured(b) ? b.data.featuredOrder : Number.POSITIVE_INFINITY;
    if (af !== bf) return af - bf;
    return byDateDesc(a, b);
  });

export const moreProjects = (all: Project[]): Project[] => {
  const featuredIds = new Set(projectsFeatured(all).map((p) => p.id));
  return all.filter((p) => p.data.show_tile && !featuredIds.has(p.id)).sort(byDateDesc);
};

import stats from '@/lib/content/github-stats.json';

type RepoStats = { stars: number; downloads: number };

export const githubStats: {
  total: RepoStats;
  repos: Record<string, RepoStats>;
} = stats;

const formatter = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
  roundingMode: 'floor',
});

const totalFormatter = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
  roundingMode: 'floor',
});

export const compactCount = (count: number) => formatter.format(count);

const downloadsFormatter = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumSignificantDigits: 2,
  roundingMode: 'floor',
});

export const compactDownloads = (count: number) =>
  `${downloadsFormatter.format(count)}+`;

export const compactTotal = (count: number) =>
  `${totalFormatter.format(count)}+`;

export const repoFromUrl = (href: string) => href.split('/').pop() ?? '';

export const fillStats = (text: string) =>
  text.replace(/\{(\w+)\.(stars|downloads)\}/g, (match, repo, key) => {
    const source =
      repo === 'total' ? githubStats.total : githubStats.repos[repo];
    if (!source) return match;
    const count = source[key as keyof RepoStats];
    if (repo === 'total') return compactTotal(count);
    return key === 'downloads' ? compactDownloads(count) : compactCount(count);
  });

import stats from '@/lib/content/github-stats.json';

type RepoStats = { stars: number; downloads: number };

export const githubStats: {
  total: RepoStats;
  repos: Record<string, RepoStats>;
} = stats;

const formatter = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumSignificantDigits: 3,
  roundingMode: 'floor',
});

const totalFormatter = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
  roundingMode: 'floor',
});

// Per repo: 662483 -> "662K", 3311 -> "3.31K". Rounded down.
export const compactCount = (count: number) => formatter.format(count);

const downloadsFormatter = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumSignificantDigits: 2,
  roundingMode: 'floor',
});

// Per repo downloads: 662483 -> "660K+", 245489 -> "240K+".
export const compactDownloads = (count: number) =>
  `${downloadsFormatter.format(count)}+`;

// Totals: 1032640 -> "1M+", 1180000 -> "1.1M+", 7913 -> "7.9K+".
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

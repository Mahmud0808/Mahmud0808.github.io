import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';

const USER = 'Mahmud0808';
const OUTPUT = 'src/lib/content/github-stats.json';
// Local runs refresh at most twice a day to stay under GitHub's
// unauthenticated rate limit. CI always refreshes.
const STAMP = 'node_modules/.cache/github-stats-stamp';
const MAX_AGE_MS = 12 * 60 * 60 * 1000;

const headers = { Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

const getAll = async (path) => {
  const items = [];
  for (let page = 1; page <= 10; page += 1) {
    const response = await fetch(
      `https://api.github.com/${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${page}`,
      { headers, signal: AbortSignal.timeout(15_000) }
    );
    if (!response.ok) throw new Error(`GitHub API ${response.status}`);
    const batch = await response.json();
    items.push(...batch);
    if (batch.length < 100) break;
  }
  return items;
};

const isFresh = async () => {
  if (process.env.CI) return false;
  try {
    return Date.now() - (await stat(STAMP)).mtimeMs < MAX_AGE_MS;
  } catch {
    return false;
  }
};

if (await isFresh()) {
  console.log(`GitHub stats fetched recently; using ${OUTPUT}`);
} else {
  try {
    const repos = (await getAll(`users/${USER}/repos`)).filter(
      (repo) => !repo.fork
    );
    const entries = await Promise.all(
      repos.map(async (repo) => {
        const releases = await getAll(`repos/${USER}/${repo.name}/releases`);
        const downloads = releases
          .flatMap((release) => release.assets)
          .reduce((sum, asset) => sum + asset.download_count, 0);
        return [repo.name, { stars: repo.stargazers_count, downloads }];
      })
    );
    entries.sort(([a], [b]) => a.localeCompare(b));

    const stats = {
      total: {
        stars: entries.reduce((sum, [, repo]) => sum + repo.stars, 0),
        downloads: entries.reduce((sum, [, repo]) => sum + repo.downloads, 0),
      },
      repos: Object.fromEntries(entries),
    };

    const next = `${JSON.stringify(stats, null, 2)}\n`;
    const current = await readFile(OUTPUT, 'utf8').catch(() => '');
    if (next !== current) await writeFile(OUTPUT, next);
    await mkdir('node_modules/.cache', { recursive: true });
    await writeFile(STAMP, '');
    console.log(
      `GitHub stats: ${stats.total.stars} stars, ${stats.total.downloads} downloads`
    );
  } catch (error) {
    // Keep the last saved counts so the build never fails on a network hiccup.
    console.warn(
      `GitHub stats not refreshed (${error.message}); using ${OUTPUT}`
    );
  }
}

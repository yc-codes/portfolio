// Build a dated snapshot from the two public repositories. GitHub's profile
// calendar is hidden, so these counts describe only these projects.
export const repos = ["Kept", "dhatu"] as const;
const dayMs = 86_400_000;
const windowDays = 30;
const dateKey = (time: number) => new Date(time).toISOString().slice(0, 10);

type Snapshot = { end: string; counts: Record<string, number> };

// Verified public API snapshot for offline or rate-limited builds. Keep its
// original dates so an older build never presents these as current activity.
const fallback: Snapshot = {
  end: "2026-12-11",
  counts: {
    "2026-11-18": 8, "2026-11-19": 6, "2026-11-20": 13, "2026-11-26": 1,
    "2026-12-01": 3, "2026-12-04": 6, "2026-12-06": 18, "2026-12-08": 17,
    "2026-12-09": 12, "2026-12-10": 4, "2026-12-11": 19,
  },
};

async function fetchActivity(): Promise<Snapshot> {
  const signal = AbortSignal.timeout(4000);
  const end = dateKey(Date.now());
  const since = new Date(Date.parse(end) - (windowDays - 1) * dayMs).toISOString();
  const counts: Snapshot["counts"] = {};
  await Promise.all(repos.map(async repo => {
    const url = new URL(`https://api.github.com/repos/yc-codes/${repo}/commits`);
    url.search = new URLSearchParams({ author: "yc-codes", since, per_page: "100" }).toString();
    for (let page = 1; ; page++) {
      url.searchParams.set("page", String(page));
      const response = await fetch(url, { headers: { "User-Agent": "portfolio-build" }, signal });
      if (!response.ok) throw new Error(`GitHub responded with ${response.status}`);
      const commits: { commit: { author: { date: string } } }[] = await response.json();
      for (const { commit } of commits) {
        const day = dateKey(Date.parse(commit.author.date));
        counts[day] = (counts[day] ?? 0) + 1;
      }
      if (!response.headers.get("link")?.includes('rel="next"')) break;
    }
  }));
  return { end, counts };
}

const snapshot = await fetchActivity().catch(() => fallback);
export const days = Array.from({ length: windowDays }, (_, i) => {
  const date = dateKey(Date.parse(snapshot.end) - (windowDays - i - 1) * dayMs);
  return { date, count: snapshot.counts[date] ?? 0 };
});

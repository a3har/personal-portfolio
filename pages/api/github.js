const RECENT_COUNT = 4;

// Counts each repository once, by its main language. Most used first.
const countLanguages = (repositories) => {
  const counts = {};
  repositories.forEach(({ language }) => {
    if (language) counts[language] = (counts[language] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
};

// Forks count only if they were pushed to after being forked. Otherwise the
// date belongs to the original project.
const getRecent = (repositories) =>
  repositories
    .filter(
      (repo) =>
        !repo.fork || new Date(repo.pushed_at) > new Date(repo.created_at)
    )
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, RECENT_COUNT)
    .map((repo) => ({
      name: repo.name,
      url: repo.html_url,
      description: repo.description,
      language: repo.language,
      pushedAt: repo.pushed_at,
    }));

export default async (_, res) => {
  const userResponse = await fetch("https://api.github.com/users/a3har");
  const userReposResponse = await fetch(
    "https://api.github.com/users/a3har/repos?per_page=100"
  );

  const user = await userResponse.json();
  const repositories = await userReposResponse.json();
  // If GitHub API limit reached (demo purpose)
  if (repositories.message) {
    return res.status(200).json({
      followers: null,
      stars: null,
      repoCount: null,
      following: null,
      languages: [],
      recent: [],
    });
  }
  const mine = repositories.filter((repo) => !repo.fork);
  const stars = mine.reduce((accumulator, repository) => {
    return accumulator + repository["stargazers_count"];
  }, 0);

  res.setHeader(
    "Cache-Control",
    "public, s-maxage=1200, stale-while-revalidate=600"
  );

  return res.status(200).json({
    followers: user.followers,
    stars,
    repoCount: user.public_repos,
    following: user.following,
    languages: countLanguages(mine),
    recent: getRecent(repositories),
  });
};

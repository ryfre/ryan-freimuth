export const projects = [
  {
    slug: 'shelf-life',
    repo: 'shelf-life',
    title: 'Shelf Life',
    tagline: 'Perishable-inventory and shrink tracker for a grocery fresh department',
    description:
      'A full-stack app built around the daily date check I know from work: it flags product at or near its sell-by date, suggests the markdown or pull, and reports where waste (shrink) is costing money.',
    highlights: [
      'Express REST API on PostgreSQL with constraints, indexes, and transactions',
      'Redux Toolkit Query with cache tags keeps every screen in sync after each action',
      '34 tests run the real routes and SQL against an in-memory Postgres',
    ],
    tech: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'PostgreSQL'],
    image: '/projects/shelf-life.jpg',
    imageAlt: 'Shelf Life dashboard showing today’s date check, value at risk, and a list of suggested markdowns',
    live: 'https://shelf-life-pied.vercel.app',
    code: 'https://github.com/ryfre/shelf-life',
  },
  {
    slug: 'gallery-walk',
    repo: 'gallery-walk',
    title: 'Gallery Walk',
    tagline: 'Search and save artworks from the Cleveland Museum of Art',
    description:
      'A fast, accessible way to browse more than 40,000 open-access artworks. You can search, filter by collection, open full details, and keep a favorites list that survives a page reload.',
    highlights: [
      'RTK Query handles caching, pagination, and loading and error states',
      'A small serverless proxy adds CORS support and caches responses at the edge',
      'Favorites saved to localStorage through a Redux slice, covered by 26 tests',
    ],
    tech: ['React', 'Redux Toolkit', 'React Router', 'Node.js', 'REST APIs'],
    image: '/projects/gallery-walk.jpg',
    imageAlt: 'Gallery Walk showing a grid of artworks from the Cleveland Museum of Art with search and filters',
    live: 'https://gallery-walk-pink.vercel.app',
    code: 'https://github.com/ryfre/gallery-walk',
  },
  {
    slug: 'portfolio',
    repo: 'ryan-freimuth',
    title: 'This portfolio',
    tagline: 'A fast, accessible personal site',
    description:
      'The site you’re on. It’s built with React and Vite, has no tracking, and adds live activity for each project from the GitHub API.',
    highlights: [
      'Live “last updated” dates from the GitHub REST API, cached and fails quietly',
      'Light and dark themes that follow your system setting, with no flash on load',
      'Keyboard-friendly, semantic HTML, and tested with React Testing Library',
    ],
    tech: ['React', 'Vite', 'REST APIs'],
    image: null,
    live: null,
    code: 'https://github.com/ryfre/ryan-freimuth',
  },
]

/** Every technology used across projects, most used first. */
export function allTech(list = projects) {
  const counts = new Map()
  for (const p of list) for (const t of p.tech) counts.set(t, (counts.get(t) ?? 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t)
}

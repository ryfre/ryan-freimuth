# Ryan Freimuth · Portfolio

**My personal site: who I am, what I've built, and how to reach me. Built with React and Vite.**

🔗 **Live site:** https://ryan-freimuth.vercel.app

![Portfolio home page with intro and projects](docs/screenshot.png)

## Features

- **Project showcase** with screenshots, highlights, and live demo and code links for [Shelf Life](https://github.com/ryfre/shelf-life) and [Gallery Walk](https://github.com/ryfre/gallery-walk)
- **Live "Updated …" dates** pulled from the GitHub REST API. Results are cached in `localStorage` for an hour to stay well under GitHub's unauthenticated rate limit, and if GitHub can't be reached the page still works and the dates are simply left out.
- **Filter projects by technology.** Toggle buttons use `aria-pressed` and a polite live region announces the result.
- **Light and dark themes.** The site follows your system setting and remembers your choice. A tiny inline script applies the saved theme before the first paint, so there's no flash.
- **Accessible by default:** skip link, semantic landmarks, visible focus styles, descriptive link labels, and reduced-motion support
- **Fast and private:** no tracking, no web fonts, about 73 kB of gzipped JavaScript, and long-term caching for hashed assets

## Tech stack

| | |
| --- | --- |
| UI | React 19, plain CSS with custom properties |
| Build | Vite 8 |
| Data | GitHub REST API (`/users/:user/repos`) |
| Testing | Vitest, React Testing Library, user-event (9 tests) |
| Hosting | Vercel free Hobby plan (static) |

## Project structure

```
src/
├── data/profile.js       bio, experience, skills, contact info (edit here)
├── data/projects.js      project cards
├── components/Projects.jsx   project list, filters, and cards
├── lib/github.js         GitHub API fetch, caching, and "time ago" formatting
├── lib/theme.js          light/dark theme hook
├── App.jsx               page layout
└── App.test.jsx          tests
```

All the personal content is in `src/data/`. To add an email, LinkedIn, or résumé link, fill in the empty fields in `profile.js` and they'll show up on the page.

## Run it locally

Requires Node.js 20.19+.

```bash
git clone https://github.com/ryfre/ryan-freimuth.git
cd ryan-freimuth
npm install
npm run dev     # http://localhost:5175
npm test
```

---

Built by **Ryan Freimuth**, junior full-stack developer in Crystal Lake, IL · [GitHub](https://github.com/ryfre)

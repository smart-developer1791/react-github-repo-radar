<div align="center">

# ✦ React GitHub Repo Radar

A practical React cockpit for searching GitHub repositories, reviewing open issues, checking contributor signals, and keeping a local shortlist.

![React](https://img.shields.io/badge/React-19.2-67e8f9?style=for-the-badge&logo=react&logoColor=111827)
![Vite](https://img.shields.io/badge/Vite-8.0-f97316?style=for-the-badge&logo=vite&logoColor=111827)
![Tailwind](https://img.shields.io/badge/Tailwind-4.2-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=111827)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-93c5fd?style=for-the-badge&logo=typescript&logoColor=111827)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

</div>

## ✨ Idea

`React GitHub Repo Radar` helps you quickly evaluate public repositories: search projects with the GitHub Search API, inspect the selected repository, review fresh issues, see top contributors, topics, license, stars/forks, and save a shortlist in `localStorage`.

## ⚙️ Stack

- React 19 + TypeScript 6
- Vite 8
- Tailwind CSS 4 via `@tailwindcss/vite`
- Lucide React for icons
- GitHub REST API without API keys

## 🔌 API

The project uses public GitHub REST API endpoints:

- `GET /search/repositories`
- `GET /repos/{owner}/{repo}/issues`
- `GET /repos/{owner}/{repo}/contributors`

GitHub applies rate limits for unauthenticated requests, so frequent refreshes can temporarily return a 403 response.

## 📁 Project Structure

```text
react-github-repo-radar/
|-- public/
|   `-- favicon.svg
|-- src/
|   |-- components/
|   |   |-- CommandBar.tsx
|   |   |-- ContributorStack.tsx
|   |   |-- EndpointDrawer.tsx
|   |   |-- IssueQueue.tsx
|   |   |-- MetricBadge.tsx
|   |   |-- RepoFilmstrip.tsx
|   |   |-- RepoHero.tsx
|   |   `-- SavedRepos.tsx
|   |-- lib/
|   |   |-- githubApi.ts
|   |   `-- savedRepos.ts
|   |-- App.tsx
|   |-- index.css
|   `-- main.tsx
|-- LICENSE
|-- package.json
|-- vercel.json
`-- README.md
```

## 🚀 Run

```bash
npm install
npm run dev
```

## 🧪 Checks

```bash
npm run lint
npm run build
```

## ▲ Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## 📄 License

MIT License. See [LICENSE](./LICENSE).

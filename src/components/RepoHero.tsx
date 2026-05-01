import {
  Bookmark,
  BookmarkCheck,
  CircleDot,
  Clock3,
  Code2,
  ExternalLink,
  GitFork,
  Scale,
  Star,
} from 'lucide-react'
import MetricBadge from './MetricBadge'
import type { RepoItem } from '../lib/githubApi'
import { formatCompact, formatDate } from '../lib/githubApi'

type RepoHeroProps = {
  repo: RepoItem | null
  healthScore: number
  isSaved: boolean
  onToggleSaved: (repo: RepoItem) => void
}

export default function RepoHero({
  repo,
  healthScore,
  isSaved,
  onToggleSaved,
}: RepoHeroProps) {
  if (!repo) {
    return (
      <section className="min-h-[34rem] border border-white/10 bg-white/[0.035] p-5">
        <p className="text-sm text-zinc-500">No repository selected.</p>
      </section>
    )
  }

  const topics = repo.topics.slice(0, 8)

  return (
    <section className="relative min-w-0 overflow-hidden border border-white/10 bg-zinc-950/70">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(103,232,249,0.12),transparent_38%),linear-gradient(300deg,rgba(249,115,22,0.16),transparent_44%)]" />
      <div className="relative grid min-w-0 gap-6 p-5 sm:p-6 xl:grid-cols-[minmax(0,0.88fr)_minmax(16rem,0.42fr)]">
        <div className="min-w-0">
          <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start">
            <img
              className="size-24 shrink-0 border border-white/10 bg-zinc-900 object-cover sm:size-32"
              src={repo.owner.avatar_url}
              alt=""
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase text-cyan-200">{repo.owner.login}</p>
              <h2 className="mt-2 break-words text-4xl font-black leading-none text-zinc-50 sm:text-6xl">
                {repo.name}
              </h2>
              <p className="mt-4 max-w-3xl break-words text-base leading-7 text-zinc-300">
                {repo.description || 'This repository does not expose a public description.'}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <MetricBadge
              icon={<Star className="size-4" aria-hidden="true" />}
              label="Stars"
              value={formatCompact(repo.stargazers_count)}
            />
            <MetricBadge
              icon={<GitFork className="size-4" aria-hidden="true" />}
              label="Forks"
              value={formatCompact(repo.forks_count)}
            />
            <MetricBadge
              icon={<CircleDot className="size-4" aria-hidden="true" />}
              label="Open issues"
              value={formatCompact(repo.open_issues_count)}
            />
            <MetricBadge
              icon={<Clock3 className="size-4" aria-hidden="true" />}
              label="Pushed"
              value={formatDate(repo.pushed_at)}
            />
          </div>
        </div>

        <aside className="min-w-0 border border-white/10 bg-black/20 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase text-zinc-500">Signal score</p>
              <p className="mt-2 text-5xl font-black text-orange-300">{healthScore}</p>
            </div>
            <div className="grid size-24 place-items-center border border-orange-300/30 bg-orange-300/10 text-sm font-bold text-orange-200">
              / 100
            </div>
          </div>

          <div className="mt-5 grid gap-2 text-sm text-zinc-300">
            <span className="inline-flex min-w-0 items-center gap-2 break-words">
              <Code2 className="size-4 shrink-0 text-cyan-200" aria-hidden="true" />
              {repo.language || 'Mixed language'}
            </span>
            <span className="inline-flex min-w-0 items-center gap-2 break-words">
              <Scale className="size-4 shrink-0 text-cyan-200" aria-hidden="true" />
              {repo.license?.spdx_id || 'No license signal'}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {topics.length > 0 ? (
              topics.map((topic) => (
                <span
                  className="max-w-full break-words border border-cyan-300/20 bg-cyan-300/10 px-2 py-1 text-xs font-semibold text-cyan-100"
                  key={topic}
                >
                  {topic}
                </span>
              ))
            ) : (
              <span className="text-sm text-zinc-500">No topics published.</span>
            )}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <button
              className="inline-flex min-h-11 items-center justify-center gap-2 bg-cyan-200 px-4 text-sm font-bold text-zinc-950 transition hover:bg-cyan-100"
              type="button"
              onClick={() => onToggleSaved(repo)}
            >
              {isSaved ? (
                <BookmarkCheck className="size-4" aria-hidden="true" />
              ) : (
                <Bookmark className="size-4" aria-hidden="true" />
              )}
              {isSaved ? 'Saved' : 'Save repo'}
            </button>
            <a
              className="inline-flex min-h-11 items-center justify-center gap-2 border border-white/10 px-4 text-sm font-bold text-zinc-100 transition hover:border-orange-300"
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              Open on GitHub
            </a>
          </div>
        </aside>
      </div>
    </section>
  )
}

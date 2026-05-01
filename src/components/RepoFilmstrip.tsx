import { Code2, GitFork, Star } from 'lucide-react'
import type { RepoItem } from '../lib/githubApi'
import { formatCompact, formatDate } from '../lib/githubApi'

type RepoFilmstripProps = {
  repos: RepoItem[]
  selectedId: number | null
  isLoading: boolean
  onSelect: (id: number) => void
}

export default function RepoFilmstrip({
  repos,
  selectedId,
  isLoading,
  onSelect,
}: RepoFilmstripProps) {
  if (isLoading && repos.length === 0) {
    return (
      <section className="grid gap-3 overflow-hidden">
        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 5 }, (_, index) => (
            <div
              className="h-40 min-w-72 animate-pulse border border-white/10 bg-white/[0.04]"
              key={index}
            />
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="min-w-0">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-sm font-bold uppercase text-zinc-400">Search deck</h2>
        <span className="text-xs text-zinc-600">{repos.length} loaded</span>
      </div>

      <div className="flex min-w-0 gap-3 overflow-x-auto pb-2">
        {repos.map((repo) => {
          const isSelected = repo.id === selectedId

          return (
            <button
              className={[
                'min-h-44 min-w-72 max-w-72 border p-4 text-left transition',
                isSelected
                  ? 'border-cyan-200 bg-cyan-300/10 shadow-lg shadow-cyan-950/30'
                  : 'border-white/10 bg-white/[0.035] hover:border-orange-300/70 hover:bg-white/[0.06]',
              ].join(' ')}
              key={repo.id}
              type="button"
              onClick={() => onSelect(repo.id)}
            >
              <div className="flex min-w-0 items-start gap-3">
                <img
                  className="size-11 shrink-0 border border-white/10 object-cover"
                  src={repo.owner.avatar_url}
                  alt=""
                />
                <div className="min-w-0">
                  <p className="break-words text-base font-bold text-zinc-50">{repo.name}</p>
                  <p className="break-words text-xs text-zinc-500">{repo.owner.login}</p>
                </div>
              </div>

              <p className="mt-4 line-clamp-2 min-h-10 break-words text-sm leading-5 text-zinc-400">
                {repo.description || 'No public description provided.'}
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-zinc-400">
                <span className="inline-flex min-w-0 items-center gap-1 break-words">
                  <Star className="size-3.5 shrink-0 text-orange-300" aria-hidden="true" />
                  {formatCompact(repo.stargazers_count)}
                </span>
                <span className="inline-flex min-w-0 items-center gap-1 break-words">
                  <GitFork className="size-3.5 shrink-0 text-cyan-200" aria-hidden="true" />
                  {formatCompact(repo.forks_count)}
                </span>
                <span className="inline-flex min-w-0 items-center gap-1 break-words">
                  <Code2 className="size-3.5 shrink-0 text-emerald-200" aria-hidden="true" />
                  {repo.language || 'Mixed'}
                </span>
              </div>

              <p className="mt-4 text-xs text-zinc-600">Updated {formatDate(repo.updated_at)}</p>
            </button>
          )
        })}
      </div>
    </section>
  )
}

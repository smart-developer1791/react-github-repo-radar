import { BookmarkCheck, Trash2 } from 'lucide-react'
import { formatCompact } from '../lib/githubApi'
import type { SavedRepoRecord } from '../lib/savedRepos'

type SavedReposProps = {
  savedRepos: SavedRepoRecord[]
  onOpen: (repoName: string) => void
  onRemove: (id: number) => void
}

export default function SavedRepos({ savedRepos, onOpen, onRemove }: SavedReposProps) {
  return (
    <section className="min-w-0 border border-white/10 bg-white/[0.035] p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase text-orange-300">Local shortlist</p>
          <h2 className="mt-2 text-xl font-black text-zinc-50">Saved repos</h2>
        </div>
        <BookmarkCheck className="size-5 text-cyan-200" aria-hidden="true" />
      </div>

      <div className="mt-4 grid gap-2">
        {savedRepos.length > 0 ? (
          savedRepos.map((repo) => (
            <div
              className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border border-white/10 bg-zinc-950/50 p-2"
              key={repo.id}
            >
              <img
                className="size-9 shrink-0 border border-white/10 object-cover"
                src={repo.ownerAvatar}
                alt=""
              />
              <button
                className="min-w-0 text-left"
                type="button"
                onClick={() => onOpen(repo.full_name)}
              >
                <span className="block break-words text-sm font-bold text-zinc-100">
                  {repo.full_name}
                </span>
                <span className="mt-1 block text-xs text-zinc-500">
                  {repo.language || 'Mixed'} · {formatCompact(repo.stars)} stars
                </span>
              </button>
              <button
                className="grid size-9 place-items-center border border-white/10 text-zinc-400 transition hover:border-orange-300 hover:text-orange-200"
                type="button"
                onClick={() => onRemove(repo.id)}
                aria-label={`Remove ${repo.full_name}`}
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            </div>
          ))
        ) : (
          <p className="border border-white/10 bg-zinc-950/50 p-3 text-sm leading-6 text-zinc-400">
            Save a repository from the main card to keep it here between reloads.
          </p>
        )}
      </div>
    </section>
  )
}

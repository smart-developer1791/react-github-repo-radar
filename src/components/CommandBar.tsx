import type { FormEvent } from 'react'
import { RefreshCw, Search, SlidersHorizontal } from 'lucide-react'
import type { SortMode } from '../lib/githubApi'

type CommandBarProps = {
  query: string
  sort: SortMode
  isLoading: boolean
  totalLabel: string
  onQueryChange: (value: string) => void
  onSortChange: (value: SortMode) => void
  onSubmit: () => void
  onRefresh: () => void
}

const sortOptions: Array<{ value: SortMode; label: string }> = [
  { value: 'stars', label: 'Stars' },
  { value: 'forks', label: 'Forks' },
  { value: 'updated', label: 'Updated' },
]

export default function CommandBar({
  query,
  sort,
  isLoading,
  totalLabel,
  onQueryChange,
  onSortChange,
  onSubmit,
  onRefresh,
}: CommandBarProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <header className="border border-white/10 bg-zinc-950/70 shadow-2xl shadow-cyan-950/30 backdrop-blur">
      <div className="grid gap-5 p-4 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:p-5">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase text-orange-300">
            GitHub public API cockpit
          </p>
          <h1 className="mt-3 max-w-2xl text-3xl font-black leading-none text-zinc-50 sm:text-5xl lg:text-6xl">
            Repo Radar
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-400 sm:text-base">
            Search public repositories, inspect activity signals, open issues, and
            keep a tiny shortlist in local storage.
          </p>
        </div>

        <form className="flex min-w-0 flex-col justify-end gap-3" onSubmit={handleSubmit}>
          <div className="flex min-w-0 items-center gap-3 border border-cyan-300/20 bg-cyan-300/10 px-3 py-3">
            <Search className="size-5 shrink-0 text-cyan-200" aria-hidden="true" />
            <input
              className="min-w-0 flex-1 bg-transparent text-lg font-semibold text-zinc-50 outline-none placeholder:text-zinc-500"
              type="search"
              value={query}
              placeholder="react stars:>5000 language:typescript"
              onChange={(event) => onQueryChange(event.target.value)}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
            <label className="flex min-w-0 items-center gap-2 border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-zinc-300">
              <SlidersHorizontal className="size-4 shrink-0 text-orange-300" aria-hidden="true" />
              <select
                className="min-w-0 flex-1 bg-zinc-950 text-zinc-50 outline-none"
                value={sort}
                onChange={(event) => onSortChange(event.target.value as SortMode)}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    Sort by {option.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              className="inline-flex h-11 items-center justify-center gap-2 bg-orange-400 px-4 text-sm font-bold text-zinc-950 transition hover:bg-orange-300 disabled:opacity-60"
              type="submit"
              disabled={isLoading}
            >
              <Search className="size-4" aria-hidden="true" />
              Search
            </button>

            <button
              className="inline-flex h-11 items-center justify-center gap-2 border border-white/10 px-4 text-sm font-bold text-zinc-200 transition hover:border-cyan-200 hover:text-cyan-100 disabled:opacity-60"
              type="button"
              onClick={onRefresh}
              disabled={isLoading}
            >
              <RefreshCw className={isLoading ? 'size-4 animate-spin' : 'size-4'} aria-hidden="true" />
              Refresh
            </button>
          </div>

          <p className="text-xs font-medium uppercase text-zinc-500">{totalLabel}</p>
        </form>
      </div>
    </header>
  )
}

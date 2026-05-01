import { Users } from 'lucide-react'
import type { Contributor } from '../lib/githubApi'
import { formatCompact } from '../lib/githubApi'

type ContributorStackProps = {
  contributors: Contributor[]
  isLoading: boolean
}

export default function ContributorStack({
  contributors,
  isLoading,
}: ContributorStackProps) {
  return (
    <section className="min-w-0 border border-white/10 bg-zinc-950/60 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase text-cyan-200">People signal</p>
          <h2 className="mt-2 text-2xl font-black text-zinc-50">Top contributors</h2>
        </div>
        <Users className="size-5 text-orange-300" aria-hidden="true" />
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {isLoading ? (
          Array.from({ length: 4 }, (_, index) => (
            <div
              className="h-20 animate-pulse border border-white/10 bg-white/[0.04]"
              key={index}
            />
          ))
        ) : contributors.length > 0 ? (
          contributors.map((contributor) => (
            <a
              className="flex min-w-0 items-center gap-3 border border-white/10 bg-white/[0.035] p-3 transition hover:border-orange-300/70"
              href={contributor.html_url}
              key={contributor.id}
              target="_blank"
              rel="noreferrer"
            >
              <img
                className="size-11 shrink-0 border border-white/10 object-cover"
                src={contributor.avatar_url}
                alt=""
              />
              <div className="min-w-0 flex-1">
                <p className="break-words text-sm font-bold text-zinc-100">{contributor.login}</p>
                <p className="mt-1 text-xs text-zinc-500">
                  {formatCompact(contributor.contributions)} commits
                </p>
              </div>
            </a>
          ))
        ) : (
          <div className="border border-white/10 bg-white/[0.035] p-4 text-sm text-zinc-400 sm:col-span-2">
            Contributors endpoint returned no visible records.
          </div>
        )}
      </div>
    </section>
  )
}

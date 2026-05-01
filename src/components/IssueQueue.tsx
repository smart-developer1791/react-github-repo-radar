import { CircleDot, ExternalLink, MessageSquare } from 'lucide-react'
import type { IssueItem } from '../lib/githubApi'
import { formatDate } from '../lib/githubApi'

type IssueQueueProps = {
  issues: IssueItem[]
  isLoading: boolean
  repoName: string
}

export default function IssueQueue({ issues, isLoading, repoName }: IssueQueueProps) {
  return (
    <section className="min-w-0 border border-white/10 bg-white/[0.035] p-4 sm:p-5">
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase text-orange-300">Open issue stream</p>
          <h2 className="mt-2 break-words text-2xl font-black text-zinc-50">
            {repoName || 'Queue'}
          </h2>
        </div>
        <CircleDot className="size-5 shrink-0 text-cyan-200" aria-hidden="true" />
      </div>

      <div className="mt-5 grid gap-3">
        {isLoading ? (
          Array.from({ length: 5 }, (_, index) => (
            <div
              className="h-24 animate-pulse border border-white/10 bg-white/[0.04]"
              key={index}
            />
          ))
        ) : issues.length > 0 ? (
          issues.map((issue) => (
            <article
              className="min-w-0 border border-white/10 bg-zinc-950/60 p-3"
              key={issue.id}
            >
              <div className="flex min-w-0 items-start gap-3">
                <img
                  className="size-8 shrink-0 border border-white/10 object-cover"
                  src={issue.user.avatar_url}
                  alt=""
                />
                <div className="min-w-0 flex-1">
                  <a
                    className="block min-w-0 break-words text-sm font-bold leading-6 text-zinc-100 transition hover:text-cyan-100"
                    href={issue.html_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    #{issue.number} {issue.title}
                  </a>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                    <span className="break-words">{issue.user.login}</span>
                    <span>Updated {formatDate(issue.updated_at)}</span>
                    <span className="inline-flex items-center gap-1">
                      <MessageSquare className="size-3.5" aria-hidden="true" />
                      {issue.comments}
                    </span>
                  </div>
                </div>
                <a
                  className="grid size-9 shrink-0 place-items-center border border-white/10 text-zinc-300 transition hover:border-cyan-200 hover:text-cyan-100"
                  href={issue.html_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open issue ${issue.number}`}
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              </div>

              {issue.labels.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {issue.labels.slice(0, 4).map((label) => (
                    <span
                      className="max-w-full break-words border px-2 py-1 text-xs font-semibold text-zinc-100"
                      key={label.id}
                      style={{
                        backgroundColor: `#${label.color}24`,
                        borderColor: `#${label.color}`,
                      }}
                    >
                      {label.name}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))
        ) : (
          <div className="border border-white/10 bg-zinc-950/60 p-4 text-sm leading-6 text-zinc-400">
            No open non-PR issues were returned for this repository.
          </div>
        )}
      </div>
    </section>
  )
}

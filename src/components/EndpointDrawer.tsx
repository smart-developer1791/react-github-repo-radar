import { TerminalSquare } from 'lucide-react'
import type { RepoItem, SortMode } from '../lib/githubApi'
import { getContributorsUrl, getIssuesUrl, getSearchUrl } from '../lib/githubApi'

type EndpointDrawerProps = {
  repo: RepoItem | null
  query: string
  sort: SortMode
}

export default function EndpointDrawer({ repo, query, sort }: EndpointDrawerProps) {
  const endpoints = [
    ['Search', getSearchUrl(query, sort)],
    ...(repo
      ? [
          ['Issues', getIssuesUrl(repo.full_name)],
          ['Contributors', getContributorsUrl(repo.full_name)],
        ]
      : []),
  ]

  return (
    <section className="min-w-0 border border-white/10 bg-zinc-950/60 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase text-cyan-200">Live payload</p>
          <h2 className="mt-2 text-xl font-black text-zinc-50">REST calls</h2>
        </div>
        <TerminalSquare className="size-5 text-orange-300" aria-hidden="true" />
      </div>

      <div className="mt-4 grid gap-3">
        {endpoints.map(([label, url]) => (
          <div className="min-w-0 border border-white/10 bg-black/20 p-3" key={label}>
            <p className="text-xs font-bold uppercase text-zinc-500">{label}</p>
            <a
              className="mt-2 block break-all font-mono text-xs leading-5 text-cyan-100 hover:text-cyan-50"
              href={url}
              target="_blank"
              rel="noreferrer"
            >
              {url}
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

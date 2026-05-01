import { useEffect, useMemo, useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import CommandBar from './components/CommandBar'
import ContributorStack from './components/ContributorStack'
import EndpointDrawer from './components/EndpointDrawer'
import IssueQueue from './components/IssueQueue'
import RepoFilmstrip from './components/RepoFilmstrip'
import RepoHero from './components/RepoHero'
import SavedRepos from './components/SavedRepos'
import type { Contributor, IssueItem, RepoItem, SortMode } from './lib/githubApi'
import {
  fetchRepoBundle,
  formatCompact,
  getHealthScore,
  searchRepos,
} from './lib/githubApi'
import {
  loadSavedRepos,
  persistSavedRepos,
  toSavedRepo,
  type SavedRepoRecord,
} from './lib/savedRepos'

const DEFAULT_QUERY = 'react stars:>5000 language:typescript'

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Unexpected GitHub API error.'
}

function isAbortError(error: unknown) {
  return error instanceof DOMException && error.name === 'AbortError'
}

function App() {
  const [query, setQuery] = useState(DEFAULT_QUERY)
  const [submittedQuery, setSubmittedQuery] = useState(DEFAULT_QUERY)
  const [sort, setSort] = useState<SortMode>('stars')
  const [refreshIndex, setRefreshIndex] = useState(0)
  const [repos, setRepos] = useState<RepoItem[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [hasPartialResults, setHasPartialResults] = useState(false)
  const [selectedRepoId, setSelectedRepoId] = useState<number | null>(null)
  const [issues, setIssues] = useState<IssueItem[]>([])
  const [contributors, setContributors] = useState<Contributor[]>([])
  const [savedRepos, setSavedRepos] = useState<SavedRepoRecord[]>(loadSavedRepos)
  const [isSearching, setIsSearching] = useState(true)
  const [isRepoLoading, setIsRepoLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const selectedRepo = useMemo(() => {
    return repos.find((repo) => repo.id === selectedRepoId) ?? repos[0] ?? null
  }, [repos, selectedRepoId])

  const selectedRepoName = selectedRepo?.full_name ?? ''

  const isSelectedSaved = selectedRepo
    ? savedRepos.some((repo) => repo.id === selectedRepo.id)
    : false

  const totalLabel =
    totalCount > 0
      ? `${formatCompact(totalCount)} repositories${hasPartialResults ? ' · partial result set' : ''}`
      : 'Ready for search'

  const healthScore = selectedRepo ? getHealthScore(selectedRepo, issues) : 0

  useEffect(() => {
    let isActive = true
    const controller = new AbortController()

    async function runSearch() {
      await Promise.resolve()

      if (!isActive) {
        return
      }

      setIsSearching(true)
      setError(null)

      try {
        const data = await searchRepos(submittedQuery, sort, controller.signal)

        if (!isActive) {
          return
        }

        setRepos(data.items)
        setTotalCount(data.total_count)
        setHasPartialResults(data.incomplete_results)
        setSelectedRepoId((current) =>
          data.items.some((repo) => repo.id === current)
            ? current
            : (data.items[0]?.id ?? null),
        )
      } catch (caught) {
        if (isAbortError(caught) || !isActive) {
          return
        }

        setError(getErrorMessage(caught))
      } finally {
        if (isActive) {
          setIsSearching(false)
        }
      }
    }

    void runSearch()

    return () => {
      isActive = false
      controller.abort()
    }
  }, [submittedQuery, sort, refreshIndex])

  useEffect(() => {
    if (!selectedRepoName) {
      return
    }

    let isActive = true
    const controller = new AbortController()

    async function runRepoLoad() {
      await Promise.resolve()

      if (!isActive) {
        return
      }

      setIsRepoLoading(true)

      try {
        const bundle = await fetchRepoBundle(selectedRepoName, controller.signal)

        if (!isActive) {
          return
        }

        setIssues(bundle.issues)
        setContributors(bundle.contributors)
      } catch (caught) {
        if (isAbortError(caught) || !isActive) {
          return
        }

        setIssues([])
        setContributors([])
      } finally {
        if (isActive) {
          setIsRepoLoading(false)
        }
      }
    }

    void runRepoLoad()

    return () => {
      isActive = false
      controller.abort()
    }
  }, [selectedRepoName])

  useEffect(() => {
    persistSavedRepos(savedRepos)
  }, [savedRepos])

  function handleSubmit() {
    setSubmittedQuery(query)
    setIsSearching(true)
  }

  function handleRefresh() {
    setIsSearching(true)
    setRefreshIndex((current) => current + 1)
  }

  function handleSortChange(value: SortMode) {
    setSort(value)
    setIsSearching(true)
  }

  function handleToggleSaved(repo: RepoItem) {
    setSavedRepos((current) => {
      if (current.some((item) => item.id === repo.id)) {
        return current.filter((item) => item.id !== repo.id)
      }

      return [toSavedRepo(repo), ...current].slice(0, 8)
    })
  }

  function handleOpenSaved(repoName: string) {
    setQuery(repoName)
    setSubmittedQuery(repoName)
    setIsSearching(true)
  }

  function handleRemoveSaved(id: number) {
    setSavedRepos((current) => current.filter((item) => item.id !== id))
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#07080d] text-zinc-50">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(103,232,249,0.18),transparent_32%),radial-gradient(circle_at_88%_4%,rgba(249,115,22,0.16),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent_42%)]" />

      <div className="relative mx-auto flex w-full max-w-[1480px] flex-col gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <CommandBar
          query={query}
          sort={sort}
          isLoading={isSearching}
          totalLabel={totalLabel}
          onQueryChange={setQuery}
          onSortChange={handleSortChange}
          onSubmit={handleSubmit}
          onRefresh={handleRefresh}
        />

        {error && (
          <div className="flex min-w-0 items-start gap-3 border border-orange-300/40 bg-orange-300/10 p-3 text-sm leading-6 text-orange-100">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <p className="min-w-0 break-words">{error}</p>
          </div>
        )}

        <RepoFilmstrip
          repos={repos}
          selectedId={selectedRepo?.id ?? null}
          isLoading={isSearching}
          onSelect={setSelectedRepoId}
        />

        <section className="grid gap-5 xl:grid-cols-[minmax(0,1.28fr)_minmax(20rem,0.72fr)]">
          <RepoHero
            repo={selectedRepo}
            healthScore={healthScore}
            isSaved={isSelectedSaved}
            onToggleSaved={handleToggleSaved}
          />
          <IssueQueue
            issues={issues}
            isLoading={isRepoLoading}
            repoName={selectedRepoName}
          />
        </section>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <ContributorStack contributors={contributors} isLoading={isRepoLoading} />
          <div className="grid min-w-0 gap-5 md:grid-cols-2">
            <SavedRepos
              savedRepos={savedRepos}
              onOpen={handleOpenSaved}
              onRemove={handleRemoveSaved}
            />
            <EndpointDrawer repo={selectedRepo} query={submittedQuery} sort={sort} />
          </div>
        </section>
      </div>
    </main>
  )
}

export default App

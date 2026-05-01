const API_BASE = 'https://api.github.com'
const API_VERSION = '2026-03-10'
const DEFAULT_PER_PAGE = 12

const requestHeaders = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': API_VERSION,
}

export type SortMode = 'stars' | 'forks' | 'updated'

export type RepoItem = {
  id: number
  name: string
  full_name: string
  html_url: string
  description: string | null
  stargazers_count: number
  forks_count: number
  open_issues_count: number
  language: string | null
  topics: string[]
  updated_at: string
  pushed_at: string
  owner: {
    login: string
    avatar_url: string
    html_url: string
  }
  license: {
    spdx_id: string
    name: string
  } | null
}

export type SearchResponse = {
  total_count: number
  incomplete_results: boolean
  items: RepoItem[]
}

export type IssueItem = {
  id: number
  number: number
  title: string
  html_url: string
  state: string
  created_at: string
  updated_at: string
  comments: number
  labels: Array<{
    id: number
    name: string
    color: string
  }>
  user: {
    login: string
    avatar_url: string
  }
  pull_request?: unknown
}

export type Contributor = {
  id: number
  login: string
  avatar_url: string
  html_url: string
  contributions: number
}

export type RepoBundle = {
  issues: IssueItem[]
  contributors: Contributor[]
}

function normalizeQuery(query: string) {
  const trimmed = query.trim()
  return trimmed.length > 0 ? trimmed : 'react stars:>5000'
}

function repoParts(fullName: string) {
  const [owner, repo] = fullName.split('/')

  if (!owner || !repo) {
    throw new Error('Repository name should look like owner/repo.')
  }

  return { owner, repo }
}

async function requestJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { headers: requestHeaders, signal })

  if (!response.ok) {
    const fallback =
      response.status === 403
        ? 'GitHub API rate limit is temporarily exhausted for unauthenticated requests.'
        : `GitHub API responded with ${response.status}.`

    throw new Error(fallback)
  }

  return response.json() as Promise<T>
}

export function getSearchUrl(
  query: string,
  sort: SortMode,
  perPage = DEFAULT_PER_PAGE,
) {
  const params = new URLSearchParams({
    q: normalizeQuery(query),
    sort,
    order: 'desc',
    per_page: String(perPage),
  })

  return `${API_BASE}/search/repositories?${params.toString()}`
}

export function getIssuesUrl(fullName: string, perPage = 12) {
  const { owner, repo } = repoParts(fullName)
  const params = new URLSearchParams({
    state: 'open',
    sort: 'updated',
    direction: 'desc',
    per_page: String(perPage),
  })

  return `${API_BASE}/repos/${owner}/${repo}/issues?${params.toString()}`
}

export function getContributorsUrl(fullName: string, perPage = 8) {
  const { owner, repo } = repoParts(fullName)
  const params = new URLSearchParams({
    per_page: String(perPage),
  })

  return `${API_BASE}/repos/${owner}/${repo}/contributors?${params.toString()}`
}

export async function searchRepos(
  query: string,
  sort: SortMode,
  signal?: AbortSignal,
) {
  return requestJson<SearchResponse>(getSearchUrl(query, sort), signal)
}

export async function fetchRepoBundle(
  fullName: string,
  signal?: AbortSignal,
): Promise<RepoBundle> {
  const [issuesResult, contributorsResult] = await Promise.allSettled([
    requestJson<IssueItem[]>(getIssuesUrl(fullName), signal),
    requestJson<Contributor[]>(getContributorsUrl(fullName), signal),
  ])

  return {
    issues:
      issuesResult.status === 'fulfilled'
        ? issuesResult.value.filter((issue) => !issue.pull_request).slice(0, 8)
        : [],
    contributors:
      contributorsResult.status === 'fulfilled' ? contributorsResult.value : [],
  }
}

export function formatCompact(value: number) {
  return new Intl.NumberFormat('en', {
    maximumFractionDigits: 1,
    notation: 'compact',
  }).format(value)
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))
}

export function getHealthScore(repo: RepoItem, issues: IssueItem[]) {
  const updatedDays =
    (Date.now() - new Date(repo.pushed_at || repo.updated_at).getTime()) /
    (1000 * 60 * 60 * 24)
  const freshness = Math.max(0, 34 - Math.min(34, updatedDays))
  const popularity = Math.min(42, Math.log10(repo.stargazers_count + 10) * 12)
  const collaboration = Math.min(14, Math.log10(repo.forks_count + 10) * 5)
  const issueLoad = Math.max(0, 10 - Math.min(10, issues.length))

  return Math.round(Math.min(100, freshness + popularity + collaboration + issueLoad))
}

import type { RepoItem } from './githubApi'

export type SavedRepoRecord = {
  id: number
  full_name: string
  html_url: string
  language: string | null
  ownerAvatar: string
  stars: number
}

const STORAGE_KEY = 'react-github-repo-radar.saved'

function isSavedRepoRecord(value: unknown): value is SavedRepoRecord {
  if (!value || typeof value !== 'object') {
    return false
  }

  const record = value as Record<string, unknown>

  return (
    typeof record.id === 'number' &&
    typeof record.full_name === 'string' &&
    typeof record.html_url === 'string' &&
    (typeof record.language === 'string' || record.language === null) &&
    typeof record.ownerAvatar === 'string' &&
    typeof record.stars === 'number'
  )
}

export function loadSavedRepos() {
  if (typeof window === 'undefined') {
    return []
  }

  const stored = window.localStorage.getItem(STORAGE_KEY)

  if (!stored) {
    return []
  }

  try {
    const parsed: unknown = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed.filter(isSavedRepoRecord) : []
  } catch {
    return []
  }
}

export function persistSavedRepos(items: SavedRepoRecord[]) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }
}

export function toSavedRepo(repo: RepoItem): SavedRepoRecord {
  return {
    id: repo.id,
    full_name: repo.full_name,
    html_url: repo.html_url,
    language: repo.language,
    ownerAvatar: repo.owner.avatar_url,
    stars: repo.stargazers_count,
  }
}

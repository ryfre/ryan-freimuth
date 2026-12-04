import { useEffect, useState } from 'react'

const CACHE_KEY = 'gh-repos-v1'
const CACHE_MS = 60 * 60 * 1000 // GitHub allows 60 unauthenticated requests/hour, so cache for an hour.

/** "today", "yesterday", "3 days ago", "2 months ago"… */
export function timeAgo(iso, now = new Date()) {
  const then = new Date(iso)
  if (Number.isNaN(then.getTime())) return null
  const days = Math.floor((now - then) / 86_400_000)
  if (days <= 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 30) return `${days} days ago`
  const months = Math.floor(days / 30)
  if (months < 12) return months === 1 ? '1 month ago' : `${months} months ago`
  const years = Math.floor(days / 365)
  return years <= 1 ? '1 year ago' : `${years} years ago`
}

function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY))
    if (cached && Date.now() - cached.at < CACHE_MS) return cached.repos
  } catch {
    /* ignore bad cache */
  }
  return null
}

/** Fetch public repo info for a user. Returns { [repoName]: { pushedAt, stars, language } }. */
export async function fetchRepos(user, fetchImpl = fetch) {
  const res = await fetchImpl(`https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed`, {
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`)
  const list = await res.json()
  return Object.fromEntries(
    list.map((r) => [r.name, { pushedAt: r.pushed_at, stars: r.stargazers_count, language: r.language }]),
  )
}

/** Live repo info, or null while loading / if GitHub is unreachable (the UI just hides it). */
export function useRepos(user) {
  const [repos, setRepos] = useState(readCache)
  useEffect(() => {
    if (repos) return
    let cancelled = false
    fetchRepos(user)
      .then((data) => {
        if (cancelled) return
        setRepos(data)
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos: data }))
        } catch {
          /* storage full or blocked */
        }
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [user, repos])
  return repos
}

import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { allTech, projects } from './data/projects'
import { fetchRepos, timeAgo } from './lib/github'

const ghResponse = [
  { name: 'shelf-life', pushed_at: '2026-12-01T12:00:00Z', stargazers_count: 2, language: 'JavaScript' },
  { name: 'gallery-walk', pushed_at: '2026-11-20T12:00:00Z', stargazers_count: 0, language: 'JavaScript' },
]

function mockGitHub({ ok = true } = {}) {
  const fn = vi.fn(async () => (ok ? new Response(JSON.stringify(ghResponse)) : new Response('rate limited', { status: 403 })))
  vi.stubGlobal('fetch', fn)
  return fn
}

describe('helpers', () => {
  it('describes how long ago something happened', () => {
    const now = new Date('2026-12-03T12:00:00Z')
    expect(timeAgo('2026-12-03T08:00:00Z', now)).toBe('today')
    expect(timeAgo('2026-12-02T08:00:00Z', now)).toBe('yesterday')
    expect(timeAgo('2026-11-26T12:00:00Z', now)).toBe('7 days ago')
    expect(timeAgo('2026-09-01T12:00:00Z', now)).toBe('3 months ago')
    expect(timeAgo('2024-06-01T12:00:00Z', now)).toBe('2 years ago')
    expect(timeAgo('not a date', now)).toBeNull()
  })

  it('maps the GitHub API response by repo name', async () => {
    const repos = await fetchRepos('ryfre', mockGitHub())
    expect(repos['shelf-life']).toEqual({ pushedAt: '2026-12-01T12:00:00Z', stars: 2, language: 'JavaScript' })
  })

  it('throws when GitHub refuses, so the UI can ignore it', async () => {
    await expect(fetchRepos('ryfre', mockGitHub({ ok: false }))).rejects.toThrow('403')
  })

  it('lists the most-used technologies first', () => {
    expect(allTech(projects)[0]).toBe('React')
  })
})

describe('portfolio page', () => {
  it('shows each project with working links', async () => {
    mockGitHub()
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hi, I’m Ryan')
    const card = screen.getByRole('article', { name: 'Shelf Life' })
    expect(within(card).getByRole('link', { name: 'Live demo of Shelf Life' })).toHaveAttribute('href', 'https://shelf-life-pied.vercel.app')
    expect(within(card).getByRole('link', { name: 'Code for Shelf Life' })).toHaveAttribute('href', 'https://github.com/ryfre/shelf-life')
    expect(await within(card).findByText(/^Updated /)).toBeInTheDocument()
  })

  it('still renders when GitHub is unavailable', async () => {
    const fetch = mockGitHub({ ok: false })
    render(<App />)
    await vi.waitFor(() => expect(fetch).toHaveBeenCalled())
    expect(screen.getAllByRole('article')).toHaveLength(projects.length)
    expect(screen.queryByText(/^Updated /)).not.toBeInTheDocument()
  })

  it('filters projects by technology', async () => {
    mockGitHub()
    render(<App />)
    const filters = screen.getByRole('group', { name: 'Filter projects by technology' })
    await userEvent.click(within(filters).getByRole('button', { name: 'PostgreSQL' }))
    expect(screen.getAllByRole('article').map((a) => a.getAttribute('aria-labelledby'))).toEqual(['shelf-life-title'])
    expect(within(filters).getByRole('button', { name: 'PostgreSQL' })).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(within(filters).getByRole('button', { name: 'All' }))
    expect(screen.getAllByRole('article')).toHaveLength(projects.length)
  })

  it('toggles and remembers the color theme', async () => {
    mockGitHub()
    render(<App />)
    const before = document.documentElement.dataset.theme
    const toggle = screen.getByRole('button', { name: /Switch to (light|dark) theme/ })
    await userEvent.click(toggle)
    const after = document.documentElement.dataset.theme
    expect(after).not.toBe(before)
    expect(localStorage.getItem('theme')).toBe(after)
  })

  it('hides contact options that are not filled in', () => {
    mockGitHub()
    render(<App />)
    const contact = screen.getByRole('region', { name: 'Let’s talk' })
    expect(within(contact).getByRole('link', { name: 'github.com/ryfre' })).toBeInTheDocument()
    expect(within(contact).queryByRole('link', { name: 'LinkedIn' })).not.toBeInTheDocument()
  })
})

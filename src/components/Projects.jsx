import { useState } from 'react'
import { allTech, projects as defaultProjects } from '../data/projects'
import { timeAgo } from '../lib/github'

function ProjectCard({ project, repo }) {
  const updated = repo?.pushedAt ? timeAgo(repo.pushedAt) : null
  return (
    <article className={`project${project.image ? '' : ' project--compact'}`} aria-labelledby={`${project.slug}-title`}>
      {project.image && (
        <a className="project__shot" href={project.live ?? project.code} tabIndex={-1} aria-hidden="true">
          <img src={project.image} alt="" loading="lazy" width="1280" height="800" />
        </a>
      )}
      <div className="project__body">
        <h3 id={`${project.slug}-title`}>{project.title}</h3>
        <p className="project__tagline">{project.tagline}</p>
        {project.image && <p className="visually-hidden">{project.imageAlt}</p>}
        <p>{project.description}</p>
        <ul className="project__highlights">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <ul className="tags" aria-label="Built with">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="project__footer">
          <div className="project__links">
            {project.live && (
              <a className="button" href={project.live} aria-label={`Live demo of ${project.title}`}>
                Live demo
              </a>
            )}
            <a className="button button--ghost" href={project.code} aria-label={`Code for ${project.title}`}>
              Code
            </a>
          </div>
          {updated && <p className="project__meta">Updated {updated}</p>}
        </div>
      </div>
    </article>
  )
}

export default function Projects({ repos, projects = defaultProjects }) {
  const [filter, setFilter] = useState(null)
  const techs = allTech(projects)
  const shown = filter ? projects.filter((p) => p.tech.includes(filter)) : projects

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Projects</h2>
      <div className="filters" role="group" aria-label="Filter projects by technology">
        <button type="button" aria-pressed={filter === null} onClick={() => setFilter(null)}>
          All
        </button>
        {techs.map((t) => (
          <button key={t} type="button" aria-pressed={filter === t} onClick={() => setFilter(filter === t ? null : t)}>
            {t}
          </button>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">
        {filter ? `Showing ${shown.length} of ${projects.length} projects built with ${filter}` : ''}
      </p>
      <div className="projects">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} repo={repos?.[p.repo]} />
        ))}
      </div>
    </section>
  )
}

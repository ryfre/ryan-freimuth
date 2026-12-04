import Projects from './components/Projects'
import { about, experience, profile, skills } from './data/profile'
import { useRepos } from './lib/github'
import { useTheme } from './lib/theme'

const githubUrl = `https://github.com/${profile.githubUser}`

function ThemeToggle() {
  const [theme, toggle] = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`}>
      <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
    </button>
  )
}

export default function App() {
  const repos = useRepos(profile.githubUser)
  const year = new Date().getFullYear()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap site-header__inner">
          <a className="brand" href="#top">
            <span className="brand__mark" aria-hidden="true">RF</span>
            {profile.name}
          </a>
          <nav aria-label="Main">
            <ul>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="main" className="wrap">
        <section id="top" className="hero" aria-labelledby="hero-heading">
          <p className="hero__eyebrow">
            {profile.role} · {profile.location}
          </p>
          <h1 id="hero-heading">
            Hi, I’m Ryan. I build web apps that are <em>useful</em>, <em>reliable</em>, and <em>easy to use</em>.
          </h1>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__actions">
            <a className="button" href="#projects">See my projects</a>
            <a className="button button--ghost" href={githubUrl}>GitHub</a>
            {profile.resumeUrl && <a className="button button--ghost" href={profile.resumeUrl}>Résumé</a>}
          </div>
        </section>

        <Projects repos={repos} />

        <section id="about" className="section about" aria-labelledby="about-heading">
          <h2 id="about-heading">About me</h2>
          <div className="about__grid">
            <div className="about__text">
              {about.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <ol className="timeline" aria-label="Experience and education">
              {experience.map((e) => (
                <li key={e.title}>
                  <h3>{e.title}</h3>
                  <p className="timeline__org">{e.org}</p>
                  <p>{e.summary}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills</h2>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group} className="skills__group">
                <h3>{s.group}</h3>
                <ul className="tags">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">Let’s talk</h2>
          <p>I’m looking for my first full-stack or front-end developer role. The best way to see how I work is my code.</p>
          <ul className="contact__links">
            <li><a className="button" href={githubUrl}>github.com/{profile.githubUser}</a></li>
            {profile.linkedin && <li><a className="button button--ghost" href={profile.linkedin}>LinkedIn</a></li>}
            {profile.email && <li><a className="button button--ghost" href={`mailto:${profile.email}`}>{profile.email}</a></li>}
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <p>
            © {year} {profile.name} · Built with React and Vite ·{' '}
            <a href={`${githubUrl}/ryan-freimuth`}>Source code</a>
          </p>
        </div>
      </footer>
    </>
  )
}

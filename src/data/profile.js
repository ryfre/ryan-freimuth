// Everything personal on the site lives in this file, so it's easy to update.

export const profile = {
  name: 'Ryan Freimuth',
  role: 'Junior Full-Stack Developer',
  location: 'Crystal Lake, IL',
  githubUser: 'ryfre',
  // Optional: fill these in and the Contact section will show them.
  email: '',
  linkedin: '',
  resumeUrl: '',
  intro:
    'I build full-stack web apps with React, Redux, Node.js, Express, and PostgreSQL. I came to code from photography and retail leadership, so I care about how things look and about software that holds up on a busy day.',
}

export const about = [
  'I trained as a full-stack engineer through Codecademy’s Full-Stack Engineer path, working through JavaScript, React, Redux, Node.js, Express, and PostgreSQL by building projects.',
  'Before that, I earned a studio arts degree with a concentration in photography and spent two years as a photographer at Bella Baby Photography. That work taught me composition, attention to detail, and how to put people at ease.',
  'Today I lead the meat department team at Sam’s Club. Running a fresh department means planning around deadlines that don’t move, keeping waste down, and helping a team get through the rush. I bring that same practical, people-first approach to software.',
]

export const experience = [
  {
    title: 'Meat Department Team Lead',
    org: 'Sam’s Club',
    summary: 'Lead the department team through daily operations, inventory, freshness, and customer service.',
  },
  {
    title: 'Full-Stack Engineer Path',
    org: 'Codecademy',
    summary: 'JavaScript, React, Redux, Node.js, Express, PostgreSQL, testing, and Git, learned by building projects.',
  },
  {
    title: 'Photographer',
    org: 'Bella Baby Photography',
    summary: 'Two years photographing clients, then editing and delivering the finished images.',
  },
  {
    title: 'Studio Arts Degree',
    org: 'Photography concentration',
    summary: 'Composition, color, critique, and visual storytelling.',
  },
]

export const skills = [
  { group: 'Frontend', items: ['JavaScript (ES2023)', 'React', 'Redux Toolkit', 'RTK Query', 'React Router', 'HTML & CSS', 'Responsive design', 'Accessibility'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'SQL', 'Input validation'] },
  { group: 'Tools', items: ['Git & GitHub', 'Vite', 'Vitest', 'React Testing Library', 'Supertest', 'Vercel', 'Neon'] },
]

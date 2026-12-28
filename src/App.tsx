import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, Briefcase, Calendar, Check, ChevronRight, Code2,
  Download, ExternalLink, GraduationCap, Mail, Menu, Moon, Printer,
  Send, Sun, Terminal as TerminalIcon, X, GitFork
} from 'lucide-react'

type Project = {
  name: string; category: string; description: string; details: string;
  technologies: string[]; status: string; github?: string; live?: string;
  image?: string; accent: string; featured?: boolean
}

const projects: Project[] = [
  {
    name: 'Project NIPA', category: 'AI', featured: true,
    description: 'A voice-first, multimodal assistant for everyday work and life.',
    details: 'Repository-backed features include voice and text conversation, visual and document input, Gemini responses, personal memory, habits, journal entries, timers, PWA support, and optional Google Workspace integrations.',
    technologies: ['React', 'TypeScript', 'Express', 'Gemini', 'Firebase'], status: 'Implemented',
    github: 'https://github.com/nomankarim8/Project-NIPA', accent: 'cyan'
  },
  {
    name: 'NILA', category: 'AI',
    description: 'An AI voice assistant built with Python and OpenAI.',
    details: 'NILA listens through microphone input when available, responds through speech synthesis, supports text fallback, and can open common web destinations from voice commands.',
    technologies: ['Python', 'OpenAI', 'SpeechRecognition'], status: 'Completed',
    github: 'https://github.com/nomankarim8/Project-NILA', image: 'images/project1.jpg', accent: 'violet'
  },
  {
    name: 'ClaimGuard AI', category: 'Machine Learning',
    description: 'Python, data visualization, and machine learning laboratory work.',
    details: 'A repository containing 12 machine-learning and Python experiments, notebooks, execution logs, plots, and an editable laboratory report. It documents NumPy, Pandas, Matplotlib, Seaborn, and Scikit-learn work.',
    technologies: ['Python', 'NumPy', 'Pandas', 'Scikit-learn'], status: 'Completed',
    github: 'https://github.com/nomankarim8/Insurance-Claim-Fraud-Detection', accent: 'cyan'
  },
  {
    name: 'Ncover', category: 'Web',
    description: 'An academic cover page generator for assignments and lab reports.',
    details: 'A responsive React and TypeScript application that creates A4 cover pages, shows a live preview, supports student and teacher details, and exports print-ready PDF documents.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'jsPDF'], status: 'Active',
    github: 'https://github.com/nomankarim8/ncover', live: 'https://nomankarim8.github.io/Ncover/', image: 'images/project4.avif', accent: 'violet'
  },
  {
    name: 'Smart ALPR Parking', category: 'Computer Vision',
    description: 'An ALPR-focused smart parking system concept.',
    details: 'A parking management direction combining vehicle identification, entry and exit automation, and real-time status. Repository-specific implementation details should be confirmed before publishing feature claims.',
    technologies: ['Python', 'Computer Vision'], status: 'In exploration',
    accent: 'cyan'
  }
]

const skills = [
  { title: 'Programming', items: ['Python', 'JavaScript', 'TypeScript'] },
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'React', 'Tailwind CSS'] },
  { title: 'Backend', items: ['FastAPI', 'PHP', 'REST APIs'] },
  { title: 'AI / ML', items: ['NumPy', 'Pandas', 'Scikit-learn', 'Machine Learning', 'Computer Vision'] },
  { title: 'Database', items: ['MySQL', 'SQL'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Arduino'] },
]

const base = '/nomanakarim8-Portfolio/'

function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    (localStorage.getItem('nk-theme') as 'dark' | 'light') || 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('nk-theme', theme)
  }, [theme])
  return { theme, toggle: () => setTheme(t => t === 'dark' ? 'light' : 'dark') }
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const ids = ['home', 'about', 'projects', 'skills', 'journey', 'github', 'resume', 'contact']
      let current = 'home'
      ids.forEach(id => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < 180) current = id
      })
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    ['home', 'Home'], ['about', 'About'], ['projects', 'Projects'], ['skills', 'Skills'],
    ['journey', 'Journey'], ['github', 'GitHub'], ['resume', 'Resume'], ['contact', 'Contact'],
  ]

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a className="brand" href="#home" aria-label="Noman Karim home"><span>NK</span></a>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <a className="nav-cv" href={`${base}resume.html`} target="_blank" rel="noreferrer"><Download size={16} /> CV</a>
        <button className="menu-btn" onClick={() => setOpen(v => !v)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function InteractiveTerminal() {
  const [lines, setLines] = useState<{ type: 'command' | 'output'; text: string }[]>([
    { type: 'output', text: "Welcome to noman.sh — type 'help' to explore." }
  ])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)

  const run = (raw: string) => {
    const command = raw.trim().toLowerCase()
    if (!command) return
    setHistory(h => [...h, raw])
    setHistoryIndex(-1)
    if (command === 'clear') { setLines([]); return }

    const responses: Record<string, string[]> = {
      help: ['Available commands:', '  whoami  about  skills  projects  github  resume  contact  clear'],
      whoami: ['Noman Karim — CSE undergraduate, software developer, and AI/ML enthusiast.'],
      about: ['City University, Bangladesh — B.Sc. in CSE (In Progress)', 'Interests: software engineering, AI/ML, computer vision, modern web development, Python, and automation.'],
      skills: ['Python · JavaScript · TypeScript · React · Tailwind CSS', 'FastAPI · PHP · REST APIs · MySQL · Git · Figma'],
      projects: ['Project NIPA · NILA · ClaimGuard AI · Ncover · Smart ALPR Parking'],
      github: ['Opening github.com/nomankarim8'],
      resume: ['Opening the print-ready resume'],
      contact: ['Email: karimnoman97@gmail.com', 'GitHub: github.com/nomankarim8'],
    }
    if (command === 'github') window.open('https://github.com/nomankarim8', '_blank', 'noopener,noreferrer')
    if (command === 'resume') window.open(`${base}resume.html`, '_blank', 'noopener,noreferrer')
    setLines(l => [...l, { type: 'command', text: raw }, ...(
      responses[command]?.map(text => ({ type: 'output' as const, text }))
      || [{ type: 'output' as const, text: `Command not found: ${raw}. Type 'help'.` }]
    )])
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') { run(input); setInput('') }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      const next = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(next); setInput(history[next] || '')
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      const next = historyIndex < 0 ? -1 : Math.min(history.length - 1, historyIndex + 1)
      setHistoryIndex(next); setInput(next < 0 ? '' : history[next])
    }
    if (event.ctrlKey && event.key.toLowerCase() === 'l') { event.preventDefault(); setLines([]) }
  }

  return (
    <motion.div className="terminal" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35 }}>
      <div className="terminal-bar">
        <div className="window-controls"><i /><i /><i /></div>
        <span>noman — portfolio</span>
        <TerminalIcon size={15} />
      </div>
      <div className="terminal-body" onClick={() => inputRef.current?.focus()}>
        {lines.map((line, i) => (
          <div className={`terminal-line ${line.type}`} key={i}>
            {line.type === 'command' && <span className="prompt">noman@portfolio:~$ </span>}
            <span>{line.text}</span>
          </div>
        ))}
        <div className="terminal-line command">
          <span className="prompt">noman@portfolio:~$ </span>
          <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={onKeyDown}
            aria-label="Terminal command" spellCheck={false} autoComplete="off" />
        </div>
      </div>
    </motion.div>
  )
}

function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-grid">
        <motion.div className="hero-copy" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
          <p className="eyebrow"><span /> HELLO, I'M</p>
          <h1>NOMAN <em>KARIM</em></h1>
          <h2>Building Intelligent<br />Digital Experiences.</h2>
          <p className="hero-intro">I'm a Computer Science and Engineering undergraduate passionate about modern software, AI-powered applications, and intelligent solutions.</p>
          <div className="role-row"><span>CSE Undergraduate</span><span>Software Developer</span><span>AI/ML Enthusiast</span></div>
          <div className="hero-actions">
            <a className="btn primary" href="#projects">Explore My Work <ArrowDown size={17} /></a>
            <a className="btn secondary" href={`${base}resume.html`} target="_blank" rel="noreferrer"><Download size={17} /> Download Resume</a>
            <a className="text-link" href="#contact">Let's Connect <ArrowUpRight size={16} /></a>
          </div>
        </motion.div>
        <InteractiveTerminal />
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to about"><span>SCROLL</span><i /></a>
    </section>
  )
}

function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const filters = ['All', 'AI', 'Machine Learning', 'Web', 'Computer Vision']
  const visible = filter === 'All' ? projects : projects.filter(p => p.category === filter)
  return (
    <section id="projects" className="section">
      <div className="section-heading">
        <div><p className="eyebrow">SELECTED WORK</p><h2>Featured <em>projects</em></h2></div>
        <div className="filters" aria-label="Filter projects">
          {filters.map(item => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
      </div>
      <motion.div layout className="project-grid">
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => (
            <motion.article layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: .96 }} transition={{ delay: i * .05 }}
              className={`project-card ${project.featured ? 'featured' : ''}`} key={project.name}>
              <div className={`project-preview ${project.accent}`}>
                {project.image ? <img src={`${base}${project.image}`} alt="" loading="lazy" /> : (
                  <div className="preview-ui">
                    <div className="preview-orb" />
                    <div className="preview-lines"><i /><i /><i /></div>
                  </div>
                )}
                <span className="status"><i /> {project.status}</span>
              </div>
              <div className="project-content">
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tags">{project.technologies.slice(0, 4).map(t => <span key={t}>{t}</span>)}</div>
                <div className="project-actions">
                  <button onClick={() => setSelected(project)}>View details <ChevronRight size={15} /></button>
                  {project.github && <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub`}><GitFork size={18} /></a>}
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}><ExternalLink size={18} /></a>}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {selected && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
            <motion.div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close details"><X /></button>
              <p className="project-category">{selected.category}</p><h2 id="modal-title">{selected.name}</h2>
              <p>{selected.details}</p>
              <div className="tags">{selected.technologies.map(t => <span key={t}>{t}</span>)}</div>
              <div className="modal-links">
                {selected.github && <a className="btn primary" href={selected.github} target="_blank" rel="noreferrer"><GitFork size={17} /> GitHub</a>}
                {selected.live && <a className="btn secondary" href={selected.live} target="_blank" rel="noreferrer">Live demo <ExternalLink size={17} /></a>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

type GitHubRepo = { name: string; description: string | null; html_url: string; stargazers_count: number; forks_count: number; language: string | null; updated_at: string }
type GitHubProfile = { public_repos: number; followers: number; following: number; avatar_url: string }

function GitHubDashboard() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null)
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading')
  useEffect(() => {
    const cache = localStorage.getItem('nk-github-cache')
    if (cache) {
      try {
        const parsed = JSON.parse(cache)
        setProfile(parsed.profile); setRepos(parsed.repos); setStatus('ready')
      } catch { /* ignore invalid cache */ }
    }
    Promise.all([
      fetch('https://api.github.com/users/nomankarim8').then(r => r.ok ? r.json() : Promise.reject()),
      fetch('https://api.github.com/users/nomankarim8/repos?per_page=100&sort=updated').then(r => r.ok ? r.json() : Promise.reject()),
    ]).then(([p, rs]: [GitHubProfile, GitHubRepo[]]) => {
      setProfile(p); setRepos(rs)
      localStorage.setItem('nk-github-cache', JSON.stringify({ profile: p, repos: rs }))
      setStatus('ready')
    }).catch(() => { if (!cache) setStatus('fallback') })
  }, [])

  const languages = repos.reduce<Record<string, number>>((acc, repo) => {
    if (repo.language) acc[repo.language] = (acc[repo.language] || 0) + 1
    return acc
  }, {})
  const sortedRepos = [...repos].sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()).slice(0, 6)

  return (
    <section id="github" className="section github-section">
      <div className="section-heading">
        <div><p className="eyebrow">LIVE SOURCE</p><h2>GitHub <em>activity</em></h2></div>
        <a className="btn secondary" href="https://github.com/nomankarim8" target="_blank" rel="noreferrer"><GitFork size={17} /> View profile</a>
      </div>
      {status === 'fallback' ? (
        <div className="api-fallback"><GitFork size={28} /><h3>GitHub data is temporarily unavailable</h3><p>The portfolio remains fully usable. Visit the public profile for the latest repositories.</p></div>
      ) : (
        <>
          {status === 'loading' && <div className="loading-line" />}
          <div className="github-grid">
            <div className="github-profile">
              {profile?.avatar_url && <img src={profile.avatar_url} alt="Noman Karim GitHub profile" />}
              <div><p>@nomankarim8</p><h3>Noman Karim</h3></div>
            </div>
            <div className="stat-card"><strong>{profile?.public_repos ?? '—'}</strong><span>Public repositories</span></div>
            <div className="stat-card"><strong>{profile?.followers ?? '—'}</strong><span>Followers</span></div>
            <div className="stat-card"><strong>{profile?.following ?? '—'}</strong><span>Following</span></div>
            <div className="repo-panel">
              <div className="panel-title"><h3>Recent repositories</h3><span>Public API</span></div>
              {sortedRepos.map(repo => (
                <a className="repo-row" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.name}>
                  <div><strong>{repo.name}</strong><p>{repo.description || 'No description provided'}</p></div>
                  <div className="repo-meta"><span>{repo.language || '—'}</span><span>★ {repo.stargazers_count}</span><span>⑂ {repo.forks_count}</span></div>
                </a>
              ))}
            </div>
            <div className="language-panel">
              <h3>Languages</h3>
              {Object.entries(languages).slice(0, 8).map(([language, count]) => (
                <div className="language-row" key={language}><span>{language}</span><i><b style={{ width: `${Math.max(12, count / Math.max(...Object.values(languages)) * 100)}%` }} /></i><strong>{count}</strong></div>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <div className="section-heading"><div><p className="eyebrow">ABOUT ME</p><h2>Curious mind,<br /><em>builder's spirit.</em></h2></div></div>
      <div className="about-grid">
        <motion.div className="about-card main" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="card-index">01</span>
          <p>I am a Computer Science and Engineering undergraduate at <strong>City University, Bangladesh</strong>, interested in turning ideas into useful, modern digital experiences.</p>
        </motion.div>
        <motion.div className="about-card" whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} viewport={{ once: true }}>
          <Code2 /><h3>Development philosophy</h3><p>Build thoughtfully, understand the problem, and keep interfaces clear, reliable, and accessible.</p>
        </motion.div>
        <motion.div className="about-card" whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} viewport={{ once: true }}>
          <Briefcase /><h3>Collaboration</h3><p>Open to software development, AI/ML, web, Python, automation, and research-oriented projects.</p>
        </motion.div>
        <motion.div className="about-card interests" whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 18 }} viewport={{ once: true }}>
          <h3>Technical interests</h3>
          <div className="interest-list"><span>Software Engineering</span><span>AI & ML</span><span>Computer Vision</span><span>Modern Web</span><span>Python</span><span>Automation</span></div>
        </motion.div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-heading"><div><p className="eyebrow">TECHNICAL TOOLKIT</p><h2>Skills <em>& tools</em></h2></div></div>
      <div className="skills-grid">
        {skills.map((skill, i) => (
          <motion.div className="skill-card" key={skill.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * .04 }} viewport={{ once: true }}>
            <div className="skill-title"><span>0{i + 1}</span><h3>{skill.title}</h3></div>
            <div className="skill-items">{skill.items.map(item => <span key={item}>{item}</span>)}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section id="journey" className="section">
      <div className="section-heading"><div><p className="eyebrow">MY JOURNEY</p><h2>Education <em>& learning</em></h2></div></div>
      <div className="timeline">
        <motion.div className="timeline-item" initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="timeline-mark"><GraduationCap /></div>
          <div><p>EDUCATION · IN PROGRESS</p><h3>B.Sc. in Computer Science and Engineering</h3><h4>City University, Bangladesh</h4></div>
        </motion.div>
        <motion.div className="timeline-item" initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="timeline-mark"><Code2 /></div>
          <div><p>TECHNICAL PROJECT WORK</p><h3>AI, machine learning, and full-stack exploration</h3><h4>Built repository-backed projects including NIPA, NILA, Ncover, and Python/ML laboratory work.</h4></div>
        </motion.div>
        <motion.div className="timeline-item" initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="timeline-mark"><Calendar /></div>
          <div><p>ONGOING</p><h3>Continuous learning and experimentation</h3><h4>Deepening skills in modern web development, AI/ML, computer vision, APIs, databases, and automation.</h4></div>
        </motion.div>
      </div>
    </section>
  )
}

function ResumePreview() {
  return (
    <section id="resume" className="section resume-section">
      <div className="resume-preview">
        <div className="resume-copy">
          <p className="eyebrow">RESUME / CV</p>
          <h2>A clear snapshot of my <em>work and learning.</em></h2>
          <p>ATS-friendly, print-ready, and focused on verified education, projects, skills, and technical interests.</p>
          <div className="resume-actions">
            <a className="btn primary" href={`${base}resume.html`} target="_blank" rel="noreferrer">Open resume <ArrowUpRight size={17} /></a>
            <button className="btn secondary" onClick={() => window.open(`${base}resume.html`, '_blank', 'noopener,noreferrer')}><Printer size={17} /> Print / PDF</button>
          </div>
        </div>
        <div className="resume-document" aria-label="Resume preview">
          <div className="resume-head"><div><strong>NOMAN KARIM</strong><span>Developer · AI/ML · CSE</span></div><b>NK</b></div>
          <div className="resume-rule" />
          <div className="resume-line wide" /><div className="resume-line" />
          <div className="resume-cols"><div><h4>EDUCATION</h4><i /><i /></div><div><h4>SKILLS</h4><i /><i /><i /></div></div>
          <h4>ACADEMIC PROJECTS</h4><div className="resume-project"><i /><i /><i /></div><div className="resume-project"><i /><i /></div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const email = 'karimnoman97@gmail.com'
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { window.location.href = `mailto:${email}` }
  }
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-grid">
        <div><p className="eyebrow">GET IN TOUCH</p><h2>Have a Project in Mind?<br /><em>Let's Build Something Great.</em></h2></div>
        <div className="contact-card">
          <a href={`mailto:${email}`}><span><Mail /> Email</span><strong>{email}</strong><ArrowUpRight /></a>
          <a href="https://github.com/nomankarim8" target="_blank" rel="noreferrer"><span><GitFork /> GitHub</span><strong>github.com/nomankarim8</strong><ArrowUpRight /></a>
          <button onClick={copyEmail}><span>{copied ? <Check /> : <Send />} {copied ? 'Copied' : 'Copy email'}</span><strong>{copied ? 'Ready to paste' : 'Quick copy'}</strong><ChevronRight /></button>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <a className="brand" href="#home"><span>NK</span></a>
      <p>© {new Date().getFullYear()} Noman Karim</p>
      <div><a href="https://github.com/nomankarim8" target="_blank" rel="noreferrer">GitHub</a><a href="mailto:karimnoman97@gmail.com">Email</a><a href="#home">Back to top ↑</a></div>
    </footer>
  )
}

export default function App() {
  useEffect(() => {
    const jsonLd = {
      '@context': 'https://schema.org', '@type': 'Person', name: 'Noman Karim',
      url: 'https://nomankarim8.github.io/nomanakarim8-Portfolio/',
      jobTitle: 'Software Developer', description: 'CSE undergraduate and AI/ML enthusiast',
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'City University, Bangladesh' },
      sameAs: ['https://github.com/nomankarim8'],
    }
    const script = document.createElement('script')
    script.type = 'application/ld+json'; script.textContent = JSON.stringify(jsonLd)
    document.head.appendChild(script)
    return () => { script.remove() }
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero /><About /><Projects /><Skills /><Journey /><GitHubDashboard /><ResumePreview /><Contact />
      </main>
      <Footer />
    </>
  )
}

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, Briefcase, Calendar, Check, ChevronRight, Code2,
  Download, ExternalLink, GraduationCap, Mail, Menu, Moon, Printer,
  Send, Sun, Terminal as TerminalIcon, X, GitFork, Search, Command, ArrowRight, Info, Layers
} from 'lucide-react'
import { resume } from './data/resume'
import { careerProfile } from './data/careerProfile'
import { journalEntries } from './data/journal'

type Project = {
  name: string; category: string; description: string; details: string;
  technologies: string[]; status: string; github?: string; live?: string;
  image?: string; accent: string; featured?: boolean;
  problem?: string; solution?: string; implementation?: string; challenge?: string
}

const projects: Project[] = [
  {
    name: 'Project NIPA', category: 'AI', featured: true,
    description: 'A voice-first, multimodal assistant for everyday work and life.',
    details: 'Repository-backed features include voice and text conversation, visual and document input, Gemini responses, personal memory, habits, journal entries, timers, PWA support, and optional Google Workspace integrations.',
    problem: 'Create a personal, multimodal assistant experience that brings conversation, memory, habits, journal entries, and Google Workspace-oriented tools into one product.',
    solution: 'A PWA-oriented React interface paired with an Express backend and Gemini-powered conversation flow.',
    implementation: 'The repository documents voice and text conversations, document and visual input, personal memory, journals, habits, timers, PWA support, and optional Workspace integrations.',
    challenge: 'The project separates optional external integrations from core features so setup-dependent services are not presented as already configured.',
    technologies: ['React', 'TypeScript', 'Express', 'Gemini', 'Firebase'], status: 'Implemented',
    github: 'https://github.com/nomankarim8/Project-NIPA', accent: 'cyan'
  },
  {
    name: 'NILA', category: 'AI',
    description: 'An AI voice assistant built with Python and OpenAI.',
    details: 'NILA listens through microphone input when available, responds through speech synthesis, supports text fallback, and can open common web destinations from voice commands.',
    problem: 'Provide a beginner-friendly conversational assistant that remains usable without a functioning microphone.',
    solution: 'A Python application combining speech recognition, text-to-speech, OpenAI responses, voice commands, and text fallback.',
    implementation: 'The repository includes a Python script and optional GUI and API entry points for voice and text interaction.',
    challenge: 'Microphone input and external API credentials depend on local setup and are not treated as always available.',
    technologies: ['Python', 'OpenAI', 'SpeechRecognition'], status: 'Completed',
    github: 'https://github.com/nomankarim8/Project-NILA', image: 'images/project1.jpg', accent: 'violet'
  },
  {
    name: 'Python ML Laboratory', category: 'Machine Learning',
    description: 'A documented collection of Python, data, visualization, and machine-learning experiments.',
    details: 'A repository containing laboratory notebooks, standalone Python scripts, execution logs, plots, and an editable report. It documents NumPy, Pandas, Matplotlib, Seaborn, and Scikit-learn work.',
    problem: 'Organize and document practical Python, data analysis, visualization, and machine-learning coursework.',
    solution: 'A reproducible collection of notebooks and experiments with execution records and visual outputs.',
    implementation: 'The repository covers NumPy, Pandas, Matplotlib, Seaborn, and Scikit-learn experiments.',
    challenge: 'The repository represents laboratory work rather than a deployed fraud-detection product.',
    technologies: ['Python', 'NumPy', 'Pandas', 'Scikit-learn'], status: 'Completed',
    github: 'https://github.com/nomankarim8/Insurance-Claim-Fraud-Detection', accent: 'cyan'
  },
  {
    name: 'Ncover', category: 'Web',
    description: 'An academic cover page generator for assignments and lab reports.',
    details: 'A responsive React and TypeScript application that creates A4 cover pages, shows a live preview, supports student and teacher details, and exports print-ready PDF documents.',
    problem: 'Academic cover pages often require repeated manual formatting in word-processing software.',
    solution: 'A responsive web generator with live A4 preview and downloadable PDF output.',
    implementation: 'The repository uses React, TypeScript, Tailwind CSS, html2canvas, jsPDF, and optional university-logo upload.',
    challenge: 'The exported PDF format depends on browser rendering and current document layout.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'jsPDF'], status: 'Active',
    github: 'https://github.com/nomankarim8/ncover', live: 'https://nomankarim8.github.io/Ncover/', image: 'images/project4.avif', accent: 'violet'
  },
  {
    name: 'Smart Parking with ALPR', category: 'Computer Vision', featured: false,
    description: 'A full-stack parking operations system with camera-assisted plate recognition.',
    details: 'Repository-backed capabilities include vehicle records, slot allocation, entry and exit workflows, parking history, dashboard statistics, notifications, and a confidence-aware ALPR/OCR pipeline. Real ALPR, cameras, trained weights, payments, and production integrations require separate configuration and remain explicitly unverified in the repository.',
    problem: 'Combine parking operations, vehicle records, slot management, and camera-assisted plate recognition in one administrative workflow.',
    solution: 'A React and TypeScript dashboard backed by FastAPI, MySQL/MariaDB, and optional camera and OCR integrations.',
    implementation: 'The repository documents parking sessions, fee rules, payment records, camera registry, OCR review, dashboard statistics, notifications, and JWT administration.',
    challenge: 'Real plate recognition, physical cameras, trained weights, OCR language data, merchant services, and production deployment require separate verification.',
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'MySQL', 'OpenCV'], status: 'Active',
    github: 'https://github.com/nomankarim8/smart-parking',
    live: 'https://nomankarim8.github.io/smart-parking/', accent: 'cyan'
  }
]

const skills = [
  { title: 'Programming', items: [...careerProfile.skills.programming] },
  { title: 'Frontend', items: [...careerProfile.skills.frontend] },
  { title: 'Backend', items: [...careerProfile.skills.backend] },
  { title: 'AI / ML', items: [...careerProfile.skills.ai] },
  { title: 'Database', items: [...careerProfile.skills.database] },
  { title: 'Tools', items: [...careerProfile.skills.tools] },
]

const base = '/nomanakarim8-Portfolio/'

function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('nk-theme')
    if (saved === 'dark' || saved === 'light') return saved
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('nk-theme', theme)
  }, [theme])
  useEffect(() => {
    if (localStorage.getItem('nk-theme')) return
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const update = () => setTheme(media.matches ? 'light' : 'dark')
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return { theme, toggle: () => setTheme(t => t === 'dark' ? 'light' : 'dark') }
}

function Navbar({ theme, toggle }: { theme: 'dark' | 'light'; toggle: () => void }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const ids = ['home', 'about', 'projects', 'skills', 'journey', 'github', 'now-building', 'journal', 'resume', 'contact']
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
    ['journey', 'Journey'], ['github', 'GitHub'], ['now-building', 'Now'], ['journal', 'Journal'], ['resume', 'Resume'], ['contact', 'Contact'],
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
      help: ['Available commands:', '  whoami  about  skills  projects  github  now  journal  resume  contact  clear'],
      whoami: ['Noman Karim — CSE undergraduate, software developer, and AI/ML enthusiast.'],
      about: ['City University, Bangladesh — B.Sc. in CSE (In Progress)', 'Interests: software engineering, AI/ML, computer vision, modern web development, Python, and automation.'],
      skills: ['Python · JavaScript · TypeScript · React · Tailwind CSS', 'FastAPI · Express · REST APIs · MySQL · Git'],
      projects: ['Project NIPA · NILA · Python ML Laboratory · Ncover · Smart ALPR Parking'],
      github: ['Opening github.com/nomankarim8'],
      resume: ['Opening the print-ready resume'],
      now: ['Now building: Smart Parking with ALPR — status: In Development'],
      journal: ['Two reviewed technical drafts are available in the Journal section.'],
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
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .2 }}>
          <div className="orbital orbital-one" aria-hidden="true" />
          <div className="orbital orbital-two" aria-hidden="true" />
          <div className="orbital-core" aria-hidden="true"><span>AI</span></div>
          <InteractiveTerminal />
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to about"><span>SCROLL</span><i /></a>
    </section>
  )
}

function CommandPalette({ theme, toggleTheme }: { theme: 'dark' | 'light'; toggleTheme: () => void }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const goTo = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const commands = [
    { group: 'Navigation', label: 'Go to Home', shortcut: 'H', action: () => goTo('home') },
    { group: 'Navigation', label: 'Go to About', shortcut: 'A', action: () => goTo('about') },
    { group: 'Navigation', label: 'Go to Projects', shortcut: 'P', action: () => goTo('projects') },
    { group: 'Navigation', label: 'Go to Skills', shortcut: 'S', action: () => goTo('skills') },
    { group: 'Navigation', label: 'Go to GitHub', shortcut: 'G', action: () => goTo('github') },
    { group: 'Navigation', label: 'Go to Now Building', shortcut: 'N', action: () => goTo('now-building') },
    { group: 'Navigation', label: 'Go to Journal', shortcut: 'J', action: () => goTo('journal') },
    { group: 'Navigation', label: 'Go to Contact', shortcut: 'C', action: () => goTo('contact') },
    { group: 'Actions', label: 'Open Resume', shortcut: 'R', action: () => window.open(`${base}resume.html`, '_blank', 'noopener,noreferrer') },
    { group: 'Actions', label: 'Change Theme', shortcut: 'T', action: () => toggleTheme() },
    { group: 'Actions', label: 'View GitHub', shortcut: 'V', action: () => window.open('https://github.com/nomankarim8', '_blank', 'noopener,noreferrer') },
    { group: 'Actions', label: 'Explore Featured Projects', shortcut: 'E', action: () => goTo('projects') },
    { group: 'Information', label: 'About Noman', shortcut: 'I', action: () => goTo('about') },
    { group: 'Information', label: 'Technical Skills', shortcut: 'K', action: () => goTo('skills') },
    { group: 'Information', label: 'Project Information', shortcut: 'J', action: () => goTo('projects') },
    ...projects.map(project => ({
      group: 'Information',
      label: `Project: ${project.name}`,
      shortcut: 'P',
      action: () => goTo('projects'),
    })),
    ...skills.flatMap(skill => skill.items.map(item => ({
      group: 'Information',
      label: `Skill: ${item}`,
      shortcut: 'S',
      action: () => goTo('skills'),
    }))),
    ...journalEntries.map(entry => ({
      group: 'Information',
      label: `Journal: ${entry.title}`,
      shortcut: 'J',
      action: () => goTo('journal'),
    })),
  ]
  const filtered = commands.filter(command =>
    `${command.group} ${command.label}`.toLowerCase().includes(query.trim().toLowerCase()))

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen(value => !value)
        setQuery('')
        setActive(0)
      }
      if (!open) return
      if (event.key === 'Escape') setOpen(false)
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setActive(value => Math.min(value + 1, filtered.length - 1))
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault()
        setActive(value => Math.max(value - 1, 0))
      }
      if (event.key === 'Enter' && filtered[active]) {
        event.preventDefault()
        filtered[active].action()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, query, active, filtered.length, theme])

  useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus())
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="palette-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onMouseDown={event => event.target === event.currentTarget && setOpen(false)}>
          <motion.div className="command-palette" role="dialog" aria-modal="true" aria-label="Command palette"
            initial={{ opacity: 0, y: -16, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .98 }}>
            <div className="palette-search">
              <Search size={18} />
              <input ref={inputRef} value={query} onChange={event => { setQuery(event.target.value); setActive(0) }}
                placeholder="Search commands..." aria-label="Search commands" />
              <kbd>ESC</kbd>
            </div>
            <div className="palette-results">
              {['Navigation', 'Actions', 'Information'].map(group => {
                const items = filtered.filter(command => command.group === group)
                return items.length ? (
                  <div className="palette-group" key={group}>
                    <p>{group}</p>
                    {items.map(command => {
                      const index = filtered.indexOf(command)
                      return (
                        <button key={command.label} className={index === active ? 'active' : ''} onMouseEnter={() => setActive(index)}
                          onClick={() => { command.action(); setOpen(false) }}>
                          <span>{command.group === 'Navigation' ? <ArrowRight /> : command.group === 'Actions' ? <Command /> : <Info />}{command.label}</span>
                          <kbd>{command.shortcut}</kbd>
                        </button>
                      )
                    })}
                  </div>
                ) : null
              })}
              {!filtered.length && <p className="palette-empty">No matching commands.</p>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const [query, setQuery] = useState('')
  useEffect(() => {
    if (!selected) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [selected])
  const filters = ['All', 'AI', 'Machine Learning', 'Web', 'Computer Vision']
  const visible = (filter === 'All' ? projects : projects.filter(p => p.category === filter))
    .filter(project => `${project.name} ${project.category} ${project.description} ${project.technologies.join(' ')}`
      .toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <section id="projects" className="section">
      <div className="section-heading">
        <div><p className="eyebrow">SELECTED WORK</p><h2>Featured <em>projects</em></h2></div>
        <div className="project-tools">
          <label className="project-search">
            <Search size={15} />
            <span className="sr-only">Search projects</span>
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search work" />
          </label>
          <div className="filters" aria-label="Filter projects">
            {filters.map(item => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}
          </div>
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
            <motion.div className="modal case-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close details"><X /></button>
              <div className="case-hero">
                <p className="project-category">{selected.category} / {selected.status}</p>
                <h2 id="modal-title">{selected.name}</h2>
                <p>{selected.description}</p>
              </div>
              <div className="case-content">
                {[
                  { number: '01', title: 'Problem', text: selected.problem },
                  { number: '02', title: 'Solution', text: selected.solution },
                  { number: '03', title: 'Implementation', text: selected.implementation },
                  { number: '04', title: 'Verification note', text: selected.challenge },
                ].map(item => item.text && (
                  <section key={item.title}>
                    <span>{item.number}</span>
                    <div><h3>{item.title}</h3><p>{item.text}</p></div>
                  </section>
                ))}
              </div>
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
type GitHubEvent = { id: string; type: string; created_at: string; repo: { name: string } }

function GitHubDashboard() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null)
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [events, setEvents] = useState<GitHubEvent[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading')
  useEffect(() => {
    const cache = localStorage.getItem('nk-github-cache')
    if (cache) {
      try {
        const parsed = JSON.parse(cache)
        setProfile(parsed.profile); setRepos(parsed.repos); setStatus('ready')
        setEvents(parsed.events || [])
      } catch { /* ignore invalid cache */ }
    }
    Promise.all([
      fetch('https://api.github.com/users/nomankarim8').then(r => r.ok ? r.json() : Promise.reject()),
      fetch('https://api.github.com/users/nomankarim8/repos?per_page=100&sort=updated').then(r => r.ok ? r.json() : Promise.reject()),
      fetch('https://api.github.com/users/nomankarim8/events/public?per_page=30').then(r => r.ok ? r.json() : []).catch(() => []),
    ]).then(([p, rs, publicEvents]: [GitHubProfile, GitHubRepo[], GitHubEvent[]]) => {
      setProfile(p); setRepos(rs); setEvents(publicEvents)
      localStorage.setItem('nk-github-cache', JSON.stringify({ profile: p, repos: rs, events: publicEvents }))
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
            <div className="activity-panel">
              <div className="panel-title"><h3>Recent public activity</h3><span>Public events</span></div>
              {events.length ? events.slice(0, 5).map(event => (
                <div className="activity-row" key={event.id}>
                  <span>{event.type.replace('Event', '').replace(/([A-Z])/g, ' $1').trim()}</span>
                  <strong>{event.repo.name.replace('nomankarim8/', '')}</strong>
                  <time>{new Date(event.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</time>
                </div>
              )) : <p className="activity-empty">No recent public events are available through the GitHub API.</p>}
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
          <p>I am a Computer Science and Engineering undergraduate at <strong>{careerProfile.education.institution}</strong>, interested in turning ideas into useful, modern digital experiences.</p>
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

function NowBuilding() {
  return (
    <section id="now-building" className="section now-building-section">
      <div className="section-heading">
        <div><p className="eyebrow">NOW BUILDING</p><h2>Current <em>focus</em></h2></div>
      </div>
      <motion.article className="now-building-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="now-status"><span /> IN DEVELOPMENT</div>
        <div className="now-content">
          <p className="project-category">Computer Vision / Full-Stack</p>
          <h3>Smart AI-Based Vehicle Parking with ALPR</h3>
          <p>Developing the parking operations workflow and camera-assisted OCR review while keeping hardware, trained weights, and production integrations explicitly configuration-dependent.</p>
          <div className="tags"><span>Python</span><span>FastAPI</span><span>React</span><span>TypeScript</span><span>MySQL</span><span>OpenCV</span></div>
        </div>
        <a className="btn secondary" href="https://github.com/nomankarim8/smart-parking" target="_blank" rel="noreferrer">View repository <ArrowUpRight size={16} /></a>
      </motion.article>
    </section>
  )
}

function Journal() {
  const [selected, setSelected] = useState<(typeof journalEntries)[number] | null>(null)

  useEffect(() => {
    if (!selected) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [selected])

  return (
    <section id="journal" className="section journal-section">
      <div className="section-heading">
        <div><p className="eyebrow">NOTES FROM THE BUILD PROCESS</p><h2>Technical <em>journal</em></h2></div>
      </div>
      <div className="journal-grid">
        {journalEntries.map((entry, index) => (
          <motion.article className="journal-card" key={entry.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * .05 }} viewport={{ once: true }}>
            <div className="journal-meta"><span>{entry.category}</span><span>{entry.status}</span></div>
            <h3>{entry.title}</h3>
            <p>{entry.introduction}</p>
            <div className="journal-footer"><span>{entry.readingTime}</span><button type="button" onClick={() => setSelected(entry)}>Read draft <ChevronRight size={15} /></button></div>
          </motion.article>
        ))}
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
            <motion.article className="modal journal-modal" role="dialog" aria-modal="true" aria-labelledby="journal-title" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} onClick={event => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close journal entry"><X /></button>
              <p className="project-category">{selected.category} / Draft</p>
              <h2 id="journal-title">{selected.title}</h2>
              <p className="journal-introduction">{selected.introduction}</p>
              <div className="journal-article">
                {selected.content.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <div className="journal-footer"><span>{selected.readingTime}</span><span>Related: {selected.relatedProject}</span></div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function ResumePreview() {
  return (
    <section id="resume" className="section resume-section">
      <div className="resume-preview">
        <div className="resume-copy">
          <p className="eyebrow">RESUME / CV</p>
          <h2>A technical dossier of <em>work and learning.</em></h2>
          <p>{resume.summary}</p>
          <div className="resume-actions">
            <a className="btn primary" href={`${base}resume.html`} target="_blank" rel="noreferrer">Open resume <ArrowUpRight size={17} /></a>
            <a className="btn secondary" href={`${base}resume/Noman_Karim_Resume.pdf`} download><Download size={17} /> Download PDF</a>
            <a className="btn secondary" href={`${base}resume/Noman_Karim_Resume.docx`} download><Download size={17} /> Download DOCX</a>
            <a className="btn secondary" href={`${base}resume/Noman_Karim_Visual_Resume.pdf`} download><Download size={17} /> Visual Resume</a>
            <a className="btn secondary" href={`${base}extended-cv.html`} target="_blank" rel="noreferrer">Extended CV <ArrowUpRight size={17} /></a>
            <button className="btn secondary" onClick={() => window.open(`${base}resume.html`, '_blank', 'noopener,noreferrer')}><Printer size={17} /> Print</button>
          </div>
        </div>
        <div className="resume-document" aria-label="Resume preview">
          <div className="resume-head"><div><strong>NOMAN KARIM</strong><span>Software Developer · AI/ML Enthusiast</span></div><b>01</b></div>
          <div className="resume-rule" />
          <div className="resume-line wide" /><div className="resume-line" />
          <div className="resume-cols"><div><h4>01 / SUMMARY</h4><i /><i /></div><div><h4>02 / EXPERTISE</h4><i /><i /><i /></div></div>
          <h4>03 / SELECTED PROJECTS</h4><div className="resume-project"><i /><i /><i /></div><div className="resume-project"><i /><i /></div>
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
  const { theme, toggle } = useTheme()
  const [introVisible, setIntroVisible] = useState(() => sessionStorage.getItem('nk-intro-seen') !== 'true')
  const [progress, setProgress] = useState(0)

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

  useEffect(() => {
    if (!introVisible) return
    const timer = window.setTimeout(() => {
      sessionStorage.setItem('nk-intro-seen', 'true')
      setIntroVisible(false)
    }, 650)
    return () => window.clearTimeout(timer)
  }, [introVisible])

  useEffect(() => {
    const updateProgress = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      setProgress(height > 0 ? Math.min(100, window.scrollY / height * 100) : 0)
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <>
      <AnimatePresence>
        {introVisible && (
          <motion.div className="intro" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .35 }}>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: .55, ease: 'easeInOut' }}>
              <strong>NK</strong><span>NOMAN KARIM</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
      <button className={`back-to-top ${progress > 18 ? 'visible' : ''}`} type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
        <ArrowDown size={18} style={{ transform: 'rotate(180deg)' }} />
      </button>
      <CommandPalette theme={theme} toggleTheme={toggle} />
      <Navbar theme={theme} toggle={toggle} />
      <main>
        <Hero /><About /><Projects /><Skills /><Journey /><GitHubDashboard /><NowBuilding /><Journal /><ResumePreview /><Contact />
      </main>
      <Footer />
    </>
  )
}

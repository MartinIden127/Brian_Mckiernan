import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import './motion.css'

const strengths = ['Java + Spring Boot', 'AWS + cloud-native', 'Python automation', 'Angular + TypeScript']

const impactMetrics = [
  { value: '25%', label: 'faster release cycles', detail: 'Contributed to a microservices-based trading platform on AWS, improving scalability and helping teams release new functionality faster.' },
  { value: '40%', label: 'less manual deployment work', detail: 'Built and maintained Jenkins CI/CD pipelines and automation workflows across development and production environments.' },
  { value: '30%', label: 'faster incident response', detail: 'Improved AWS-based application components and operational workflows at Raymond James, helping teams identify and resolve issues sooner.' },
  { value: '15h', label: 'saved every week', detail: 'Used Python, Linux, SQL, and Bash automation to eliminate repetitive engineering and operational work.' },
]

const arsenal = [
  { label: 'Languages', items: 'Java · Python · TypeScript · SQL · PL/SQL · Bash' },
  { label: 'Backend', items: 'Spring Boot · Spring Cloud · Hibernate · REST · SOAP · Django' },
  { label: 'Cloud', items: 'AWS · Lambda · EC2 · S3 · Redshift · CloudWatch' },
  { label: 'Delivery', items: 'Docker · Jenkins · CI/CD · Linux · Automation · Agile/Scrum' },
]

const projects = [
  { number: '01', title: 'AWS trading platform', context: 'Accenture · Financial services', result: 'Helped evolve a microservices-based trading platform on AWS, improving scalability and reducing release cycles by 25%.', stack: 'Java · Spring Boot · Spring Cloud · REST · AWS' },
  { number: '02', title: 'CI/CD automation', context: 'Accenture · Engineering enablement', result: 'Built Jenkins pipelines and Python, Linux, SQL, and Bash automation that removed approximately 15 hours of repetitive work every week.', stack: 'Jenkins · Docker · Python · Linux · Bash' },
  { number: '03', title: 'Cloud application systems', context: 'Raymond James · Production engineering', result: 'Built and improved AWS application components, reducing incident response time by approximately 30% and deployment troubleshooting time by 20%.', stack: 'Python · Lambda · EC2 · S3 · CloudWatch' },
  { number: '04', title: 'Enterprise web applications', context: 'Systech International · Full-stack delivery', result: 'Developed backend and frontend features used by thousands of enterprise users, reducing environment setup time by approximately 35%.', stack: 'Java · Angular · TypeScript · Hibernate · MySQL' },
]

const publicProjects = [
  { title: 'Nested task planner', repo: 'ToDoApp', description: 'A Java desktop app for organizing to-do lists into nested objectives.', stack: 'Java · JavaFX' },
  { title: 'Naive Bayes OCR', repo: 'Optical-Character-Recognition', description: 'A handwritten-digit recognition experiment using the MNIST dataset.', stack: 'Python · Machine learning' },
  { title: 'Policy iteration', repo: 'RL-PolicyIteration', description: 'A reinforcement-learning implementation built for a Rutgers AI course.', stack: 'Python · Reinforcement learning' },
  { title: 'Movie metadata sorter', repo: 'SysProject0', description: 'A C command-line tool that sorts CSV records with linked-list mergesort.', stack: 'C · Data structures' },
]

const timeline = [
  { number: '01', title: 'Senior Software Engineer', meta: 'Raymond James · Feb 2025 — Present', text: 'Production software for financial-services workflows, with a focus on Python, AWS, reliability, observability, and maintainable architecture.' },
  { number: '02', title: 'Software Engineering Senior Analyst', meta: 'Accenture · Sep 2021 — Jul 2025', text: 'Enterprise Java applications, Spring Boot microservices, AWS cloud services, CI/CD pipelines, automation, and high-volume workflows.' },
  { number: '03', title: 'Software Engineer', meta: 'Systech International · May 2019 — Sep 2021', text: 'Backend and frontend enterprise applications using Java, Spring, Hibernate, TypeScript, Angular, AWS, Oracle, and MySQL.' },
]

const gridWidth = 28
const gridHeight = 16

function createSeedGrid() {
  const grid = Array.from({ length: gridHeight }, () => Array(gridWidth).fill(false))
  const pattern = [[5, 6], [6, 6], [7, 6], [7, 5], [6, 4], [12, 8], [13, 8], [14, 8], [14, 7], [13, 6], [20, 4], [21, 4], [22, 4], [22, 5], [21, 6]]
  pattern.forEach(([x, y]) => { grid[y][x] = true })
  return grid
}

function stepGrid(grid) {
  return grid.map((row, y) => row.map((alive, x) => {
    let neighbors = 0
    for (let dy = -1; dy <= 1; dy += 1) {
      for (let dx = -1; dx <= 1; dx += 1) {
        if ((dx || dy) && grid[y + dy]?.[x + dx]) neighbors += 1
      }
    }
    return neighbors === 3 || (alive && neighbors === 2)
  }))
}

function Arrow({ diagonal = false }) {
  return <span className={diagonal ? 'arrow arrow-diagonal' : 'arrow'} aria-hidden="true">↗</span>
}

function AutomatonPreview() {
  const [grid, setGrid] = useState(createSeedGrid)
  const [generation, setGeneration] = useState(0)
  const [running, setRunning] = useState(true)

  useEffect(() => {
    if (!running) return undefined
    const timer = window.setInterval(() => {
      setGrid((current) => stepGrid(current))
      setGeneration((current) => current + 1)
    }, 220)
    return () => window.clearInterval(timer)
  }, [running])

  const advance = () => {
    setGrid((current) => stepGrid(current))
    setGeneration((current) => current + 1)
  }

  const reset = () => {
    setGrid(createSeedGrid())
    setGeneration(0)
    setRunning(false)
  }

  const randomize = () => {
    setGrid(Array.from({ length: gridHeight }, () =>
      Array.from({ length: gridWidth }, () => Math.random() < 0.27)))
    setGeneration(0)
    setRunning(false)
  }

  return (
    <div className="automaton-preview">
      <div className="automaton-topbar">
        <span><i /> CELLULAR AUTOMATON</span>
        <span>GEN / {String(generation).padStart(4, '0')}</span>
      </div>
      <div className="automaton-grid" role="img" aria-label={`Animated cellular automaton at generation ${generation}`}>
        {grid.flatMap((row, y) => row.map((alive, x) => (
          <span className={alive ? 'automaton-cell is-alive' : 'automaton-cell'} key={`${x}-${y}`} />
        )))}
      </div>
      <div className="automaton-controls">
        <div>
          <button type="button" onClick={() => setRunning((current) => !current)}>{running ? 'Pause' : 'Run'}</button>
          <button type="button" onClick={advance}>Step</button>
          <button type="button" onClick={randomize}>Randomize</button>
          <button type="button" onClick={reset}>Reset</button>
        </div>
        <span>CONWAY RULESET · 28 × 16</span>
      </div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeExperience, setActiveExperience] = useState(0)
  const [activeMetric, setActiveMetric] = useState(0)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const moveCursor = (event) => setCursor({ x: event.clientX, y: event.clientY })
    window.addEventListener('pointermove', moveCursor)
    return () => window.removeEventListener('pointermove', moveCursor)
  }, [])

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0)
    }
    updateScrollProgress()
    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollProgress)
  }, [])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    const revealTargets = document.querySelectorAll('[data-reveal]')
    revealTargets.forEach((element) => revealObserver.observe(element))
    const appShell = document.querySelector('.app-shell')
    appShell?.classList.add('reveal-ready')
    return () => {
      revealObserver.disconnect()
      appShell?.classList.remove('reveal-ready')
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="app-shell" style={{ '--cursor-x': `${cursor.x}px`, '--cursor-y': `${cursor.y}px`, '--scroll-progress': scrollProgress }}>
      <div className="cursor-glow" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />
      <aside className="system-rail" aria-label="Portfolio status">
        <span className="rail-mark">BM / 26</span>
        <span className="rail-line" />
        <span className="rail-status"><i /> SYSTEMS ONLINE</span>
      </aside>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Brian McKiernan home">BM<span>.</span></a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#profile" onClick={closeMenu}>Profile</a><a href="#projects" onClick={closeMenu}>Selected work</a><a href="#open-source" onClick={closeMenu}>Repositories</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#arsenal" onClick={closeMenu}>Arsenal</a><a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="resume-link" href="/info/Brian%20McKiernan.pdf" target="_blank" rel="noreferrer">View resume <Arrow diagonal /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}><span /><span /></button>
      </header>

      <main id="top">
        <section className="hero section-pad" id="profile">
          <div className="hero-top"><span className="eyebrow"><i /> Open to the right opportunity</span><span className="hero-location">Based in the US · Working globally</span></div>
          <div className="hero-grid">
            <div className="hero-copy"><p className="role-label">Brian McKiernan <span>—</span> Senior Software Engineer</p><div className="hero-signal"><span>LIVE PROFILE</span><strong>07.4</strong><small>YEARS SHIPPING</small></div><h1>Cloud systems.<br /><em>Real impact.</em></h1><p className="hero-summary">Senior Software Engineer with 7+ years building enterprise, cloud-native, and financial-services applications across backend, frontend, cloud, and automation.</p><div className="hero-actions"><a className="primary-button" href="#projects">See the work <Arrow diagonal /></a><a className="quiet-link" href="/info/Brian%20McKiernan.pdf" target="_blank" rel="noreferrer">Download resume</a></div></div>
            <div className="portrait-wrap"><div className="portrait-frame"><img src="/info/Brian%20McKiernan.jpg" alt="Brian McKiernan in a navy suit" /></div><div className="portrait-caption"><span>01 / Introduction</span><span>Brian McKiernan</span></div><div className="orbit orbit-one" /><div className="orbit orbit-two" /></div>
          </div>
          <div className="hero-footer"><span>Scroll to explore</span><span className="scroll-line" /><span>2026</span></div>
        </section>

        <section className="signal-strip"><div><strong>7+</strong><span>Years experience</span></div><div><strong>25%</strong><span>Faster release cycles</span></div><div><strong>40%</strong><span>Less manual deployment work</span></div><div><strong>15h</strong><span>Saved per week</span></div></section>

        <section className="impact-section section-pad" data-reveal><div className="section-label"><span>01</span><span>Engineering by the numbers</span></div><div className="impact-layout"><div className="impact-intro"><p className="impact-kicker">SELECT METRIC / {String(activeMetric + 1).padStart(2, '0')}</p><strong>{impactMetrics[activeMetric].value}</strong><h2>{impactMetrics[activeMetric].label}</h2><p>{impactMetrics[activeMetric].detail}</p></div><div className="metric-grid">{impactMetrics.map((metric, index) => <button className={activeMetric === index ? 'metric-card active' : 'metric-card'} key={metric.value} onClick={() => setActiveMetric(index)}><span>0{index + 1}</span><strong>{metric.value}</strong><small>{metric.label}</small><i>↗</i></button>)}</div></div></section>

        <section className="about-section section-pad" data-reveal><div className="section-label"><span>01</span><span>Profile</span></div><div className="about-content"><h2>Building systems that are <em>reliable, scalable, and useful.</em></h2><div className="about-columns"><p>My work spans Java and Spring Boot microservices, AWS-based applications, REST APIs, automation, CI/CD, and production support.</p><p>I’m comfortable across the stack and across the lifecycle: architecture, implementation, testing, troubleshooting, documentation, and continuous improvement.</p></div></div></section>

        <section className="projects-section section-pad" id="projects" data-reveal><div className="section-label"><span>02</span><span>Selected work</span></div><div className="projects-heading"><h2>Proof in the<br /><em>production.</em></h2><p>Selected engineering work from financial services and enterprise software environments.</p></div><div className="project-list">{projects.map((project, index) => <article className="project-card" style={{ '--delay': `${index * 90}ms` }} key={project.number}><div className="project-number">{project.number}</div><div className="project-card-main"><p className="project-context">{project.context}</p><h3>{project.title}</h3><p className="project-result">{project.result}</p><span className="project-stack">{project.stack}</span></div><Arrow /></article>)}</div></section>

        <section className="opensource-section section-pad" id="open-source" data-reveal>
          <div className="section-label"><span>03</span><span>Public repositories</span></div>
          <div className="opensource-heading"><h2>Have a<br /><em>rest</em></h2></div>
          <div className="repo-feature">
            <AutomatonPreview />
            <div className="repo-feature-copy"><span className="repo-kicker">INTERACTIVE DEMO / CELLULAR AUTOMATON</span><h3>Cellular automaton</h3><p>Explore an animated grid simulation. Pause the grid, advance it one generation at a time, or seed a new pattern.</p><div className="repo-tags"><span>JAVA</span><span>SWING UI</span><span>GRID SIMULATION</span></div><a className="repo-link" href="https://github.com/BMcKiernan/Lab6B-Brian-s-Brain-to-Game-of-Life" target="_blank" rel="noreferrer">View the GitHub project <Arrow diagonal /></a></div>
          </div>
          <div className="repo-grid">{publicProjects.map((project, index) => <a className="repo-card" href={`https://github.com/BMcKiernan/${project.repo}`} target="_blank" rel="noreferrer" key={project.repo}><div className="repo-card-top"><span>0{index + 1} / PUBLIC REPO</span><Arrow diagonal /></div><h3>{project.title}</h3><p>{project.description}</p><span className="repo-stack">{project.stack}</span><span className="repo-card-name">BMcKiernan / {project.repo}</span></a>)}</div>
          <a className="all-repos-link" href="https://github.com/BMcKiernan?tab=repositories" target="_blank" rel="noreferrer">Browse all public repositories <Arrow diagonal /></a>
        </section>

        <section className="experience-section section-pad" id="experience" data-reveal><div className="section-label"><span>04</span><span>Experience</span></div><div className="experience-layout"><div className="experience-intro"><h2>Seven years of<br /><em>shipping.</em></h2><p>From enterprise applications to cloud-native financial platforms, each role has added another layer of technical range.</p><a className="text-link" href="/info/Brian%20McKiernan.pdf" target="_blank" rel="noreferrer">Open full resume <Arrow diagonal /></a></div><div className="experience-list">{timeline.map((item, index) => <button className={activeExperience === index ? 'experience-item active' : 'experience-item'} key={item.number} onClick={() => setActiveExperience(index)}><span>{item.number}</span><span className="experience-title">{item.title}<small>{item.meta}</small></span><span className="experience-arrow"><Arrow /></span>{activeExperience === index && <p>{item.text}</p>}</button>)}</div></div></section>

        <section className="strengths-section section-pad" id="arsenal"><div className="strengths-heading"><span className="section-label"><span>05</span><span>Technical toolkit</span></span><p>Hands-on across application development, cloud infrastructure, automation, and production support.</p></div><div className="strength-grid">{strengths.map((strength, index) => <div className="strength" key={strength}><span>0{index + 1}</span><h3>{strength}</h3></div>)}</div><div className="arsenal-grid">{arsenal.map((group) => <div className="arsenal-card" key={group.label}><span>{group.label}</span><p>{group.items}</p></div>)}</div><div className="credential-row"><div><span>Education</span><strong>B.S. Computer Science</strong><small>Rutgers University · GPA 3.7 / 4.0</small></div><div><span>Certification</span><strong>AWS Certified Developer — Associate</strong><small>Amazon Web Services · August 2023</small></div></div></section>

        <section className="contact-section section-pad" id="contact"><div className="contact-label"><span>06 / Next step</span><span>Tampa, Florida · Open to opportunity</span></div><h2>Let’s build<br /><em>what’s next.</em></h2><div className="contact-footer"><p>newbrianmc@outlook.com<br />+1 (813) 726-0515</p><a className="primary-button light-button" href="mailto:newbrianmc@outlook.com">Email Brian <Arrow diagonal /></a></div></section>
      </main>
      <footer className="site-footer"><span>Brian McKiernan</span><span>Professional portfolio · 2026</span><a href="#top">Back to top ↑</a></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)

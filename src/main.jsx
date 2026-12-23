import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin,
  Mail, Menu, Moon, Sun, X, Code2, Layers3, Sparkles, ExternalLink,
  GraduationCap, MapPin, Terminal, Download, Check, Copy
} from 'lucide-react';
import './styles.css';

const PROFILE = {
  name: 'Saundarya Jha',
  location: 'Durgapur, West Bengal, India',
  degree: 'BCA · Artificial Intelligence specialization',
  graduation: 'Expected 2029',
  github: 'https://github.com/SAUNDARYAJHA-04',
  daymark: 'https://github.com/SAUNDARYAJHA-04/DAYMARK',
  // Add a professional email or LinkedIn URL here when you are ready to publish them.
  email: '',
  linkedin: '',
  resume: '',
};

const projects = [
  {
    number: '01', name: 'DAYMARK', category: 'Productivity · Frontend', status: 'Built',
    description: 'A focused task-dashboard concept designed to make daily planning feel clear, lightweight and manageable.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    tone: 'lime', visual: 'daymark',
    github: PROFILE.daymark,
  },
  {
    number: '02', name: 'SoBest', category: 'Brand website · UI build', status: 'Built',
    description: 'A product-led website concept for soy chunks, using a fresh green palette and in-page interactions.',
    stack: ['HTML', 'CSS'], tone: 'peach', visual: 'sobest',
  },
  {
    number: '03', name: 'Commerce & streaming UI studies', category: 'Interface recreations', status: 'Practice builds',
    description: 'A set of frontend practice builds exploring familiar shopping and streaming patterns, responsive layouts and visual hierarchy.',
    stack: ['HTML', 'CSS'], tone: 'blue', visual: 'interfaces',
  },
];

const skillGroups = [
  { title: 'Frontend foundations', note: 'Built and revised', items: ['HTML5', 'CSS3', 'Responsive design', 'Flexbox', 'CSS Grid', 'JavaScript ES6+', 'DOM & events'] },
  { title: 'Tools & workflow', note: 'Used in projects', items: ['Git', 'GitHub', 'VS Code', 'SEO fundamentals', 'UI / UX principles'] },
  { title: 'Currently learning', note: 'In progress — not yet production-level', items: ['React', 'Redux', 'TypeScript', 'Tailwind CSS', 'Bootstrap', 'Prompt engineering'] },
];

const navItems = [ ['Home', '#home'], ['About', '#about'], ['Work', '#work'], ['Skills', '#skills'], ['Contact', '#contact'] ];

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  const filters = ['All', 'Frontend', 'Interface'];
  const visibleProjects = useMemo(() => projects.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Frontend') return project.category.includes('Frontend') || project.name === 'DAYMARK';
    return project.category.includes('Interface') || project.name === 'SoBest';
  }), [activeFilter]);

  const handleCopy = async () => {
    const text = PROFILE.github;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = text;
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Saundarya Jha home" onClick={closeMenu}>
          <span className="brand-mark">S<span>.</span></span>
          <span className="brand-name">SAUNDARYA JHA</span>
        </a>
        <nav className={`desktop-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title="Toggle theme">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
          <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow reveal"><span className="eyebrow-dot" /> AVAILABLE FOR LEARNING & OPPORTUNITIES</div>
            <h1 className="hero-title reveal">Building for the <span className="serif-accent">web.</span><br />Learning by <span className="outline-text">making.</span></h1>
            <p className="hero-description reveal">I'm <strong>Saundarya Jha</strong> — a BCA student and aspiring frontend developer. I turn ideas into clean, thoughtful web experiences, one project at a time.</p>
            <div className="hero-actions reveal">
              <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17} /></a>
              <a className="text-link" href="#about">A little about me <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-meta reveal">
              <span><MapPin size={14} /> {PROFILE.location}</span>
              <span className="meta-separator" />
              <span><span className="live-dot" /> Open to internships & collaboration</span>
            </div>
          </div>
          <div className="hero-art reveal" aria-label="Abstract developer workspace illustration" role="img">
            <div className="art-grid" />
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-stamp"><span>CURIOUS</span><span>BY</span><span>DEFAULT.</span></div>
            <div className="code-card">
              <div className="code-top"><div className="window-dots"><i /><i /><i /></div><span>hello-world.jsx</span><span className="code-top-icon"><Code2 size={14} /></span></div>
              <div className="code-body">
                <div><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-green">developer</span> <span className="code-muted">=</span> {'{'}</div>
                <div><span className="line-no">02</span><span className="code-indent code-muted">name:</span> <span className="code-yellow">'Saundarya'</span><span className="code-muted">,</span></div>
                <div><span className="line-no">03</span><span className="code-indent code-muted">focus:</span> <span className="code-yellow">'Frontend'</span><span className="code-muted">,</span></div>
                <div><span className="line-no">04</span><span className="code-indent code-muted">mindset:</span> <span className="code-yellow">'Always learning'</span></div>
                <div><span className="line-no">05</span>{'}'}<span className="code-muted">;</span></div>
                <div className="code-spacer"><span className="line-no">06</span></div>
                <div><span className="line-no">07</span><span className="code-purple">export default</span> <span className="code-green">developer</span><span className="code-muted">;</span></div>
              </div>
              <div className="code-footer"><span><span className="code-footer-dot" /> BUILDING SOMETHING NEW</span><span>JSX</span></div>
            </div>
            <div className="art-orbit-label">DESIGN · CODE · REPEAT</div>
            <div className="art-index">01 / 04</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="intro-strip" aria-label="Portfolio introduction">
          <div className="section-wrap strip-inner"><span>GOOD DESIGN IS CLEAR.</span><i /> <span>GOOD CODE IS THOUGHTFUL.</span><i /> <span>GROWTH IS IN THE PROCESS.</span></div>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <div className="section-heading reveal"><span className="section-kicker">01 / ABOUT</span><h2>A work in <span className="serif-accent">progress.</span></h2></div>
          <div className="about-grid">
            <div className="about-main reveal">
              <p className="big-copy">I believe the best way to learn development is to <em>build, break, understand,</em> and build again.</p>
              <p className="body-copy">I'm currently pursuing a Bachelor of Computer Applications with an AI specialization. My focus is on strengthening frontend fundamentals, understanding how products are put together, and creating interfaces that are useful as well as considered.</p>
              <p className="body-copy">Outside code, I'm an avid reader and a curious learner who enjoys exploring how technology and design shape everyday experiences.</p>
              <div className="about-links">
                <a className="inline-link" href={PROFILE.github} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={15} /></a>
                {PROFILE.resume ? <a className="inline-link" href={PROFILE.resume} target="_blank" rel="noreferrer">View résumé <Download size={15} /></a> : <span className="quiet-note">Résumé link can be added before publishing.</span>}
              </div>
            </div>
            <aside className="education-card reveal">
              <div className="card-label"><GraduationCap size={17} /> EDUCATION</div>
              <div className="education-year">2025 — 2029</div>
              <h3>Bachelor of Computer Applications</h3>
              <p>AI Specialization</p>
              <div className="education-rule" />
              <div className="education-school">Dr. B. C. Roy Academy of Professional Courses</div>
              <span className="education-location"><MapPin size={13} /> Durgapur, India</span>
              <div className="education-tag">UNDERGRADUATE</div>
            </aside>
          </div>
        </section>

        <section className="work section-wrap section-pad" id="work">
          <div className="section-heading work-heading reveal"><div><span className="section-kicker">02 / SELECTED WORK</span><h2>Things I've <span className="serif-accent">made.</span></h2></div><p className="heading-aside">A selection of projects and<br />frontend practice builds.</p></div>
          <div className="work-toolbar reveal">
            <span className="project-count">({String(visibleProjects.length).padStart(2, '0')}) PROJECTS</span>
            <div className="filter-group" role="group" aria-label="Filter projects">
              {filters.map((filter) => <button key={filter} className={activeFilter === filter ? 'filter active' : 'filter'} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter}>{filter}</button>)}
            </div>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => <article className="project-card reveal" key={project.number}>
              <div className={`project-visual ${project.tone}`}>
                <div className="visual-top"><span>{project.category}</span><span>{project.number} / 03</span></div>
                {project.visual === 'daymark' && <div className="daymark-preview"><div className="preview-sidebar"><b>daymark<span>.</span></b><i /><i /><i /><i /></div><div className="preview-content"><div className="preview-greeting">Good morning<span>✳</span></div><div className="preview-sub">Here's your day at a glance.</div><div className="preview-stats"><b>04 <small>TASKS LEFT</small></b><b>72% <small>COMPLETED</small></b></div><div className="preview-task"><i /> Finish portfolio <span>Today</span></div><div className="preview-task"><i /> Review JavaScript <span>Today</span></div><div className="preview-task faded"><i /> Plan next sprint <span>Tomorrow</span></div></div></div>}
                {project.visual === 'sobest' && <div className="sobest-preview"><span className="so-small">GOOD FOOD. GOOD YOU.</span><b>SO<span>BEST</span></b><span className="so-line">Plant-powered goodness.</span><div className="soy-shape"><i /><i /><i /><i /><i /></div><span className="so-cta">DISCOVER THE GOODNESS ↗</span></div>}
                {project.visual === 'interfaces' && <div className="interface-preview"><div className="interface-tile tile-one"><div className="tile-bar"/><div className="tile-image"/><div className="tile-lines"/></div><div className="interface-tile tile-two"><div className="tile-bar"/><div className="tile-image"/><div className="tile-lines"/></div><div className="interface-tile tile-three"><div className="tile-bar"/><div className="tile-image"/><div className="tile-lines"/></div><span className="interface-caption">LAYOUT STUDIES / 2026</span></div>}
                <div className="visual-bottom"><span>SAUNDARYA JHA</span><ArrowUpRight size={17} /></div>
              </div>
              <div className="project-info"><div className="project-title-row"><div><span className="project-status"><i /> {project.status}</span><h3>{project.name}</h3></div>{project.github ? <a className="project-open" href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source on GitHub`}><ArrowUpRight size={19} /></a> : <span className="project-open muted-open" aria-hidden="true"><Layers3 size={18} /></span>}</div>
                <p>{project.description}</p><div className="stack-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            </article>)}
          </div>
          <div className="github-band reveal"><div className="github-band-icon"><Github size={22} /></div><div><h3>More experiments live on GitHub.</h3><p>Follow along as I learn, build and improve.</p></div><a href={PROFILE.github} target="_blank" rel="noreferrer" className="button button-dark">Visit GitHub <ArrowUpRight size={16} /></a></div>
        </section>

        <section className="skills section-wrap section-pad" id="skills">
          <div className="section-heading reveal"><span className="section-kicker">03 / TOOLKIT</span><h2>My current <span className="serif-accent">stack.</span></h2></div>
          <div className="skills-intro reveal"><p>Tools are only as useful as the problems they help solve. Here's what I'm comfortable with today and what I'm actively learning next.</p><span><Sparkles size={15} /> ALWAYS EVOLVING</span></div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => <article className={`skill-card reveal skill-card-${index + 1}`} key={group.title}><div className="skill-card-top"><span>0{index + 1}</span><span>{group.note}</span></div><h3>{group.title}</h3><div className="skill-chips">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}
          </div>
          <div className="learning-note reveal"><Terminal size={17} /><p><strong>Currently focused on:</strong> React fundamentals, state management and building stronger JavaScript fluency through practical projects.</p></div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-panel reveal"><div className="contact-decoration"><div className="contact-ring"/><span>LET'S<br />BUILD.</span></div><div className="contact-content"><span className="section-kicker">04 / GET IN TOUCH</span><h2>Have a good<br /><span className="serif-accent">one in mind?</span></h2><p>I'm interested in meaningful projects, learning opportunities and connecting with people who enjoy making things for the web.</p><div className="contact-actions"><a className="button button-primary" href={PROFILE.github} target="_blank" rel="noreferrer">Connect on GitHub <ArrowUpRight size={17} /></a>{PROFILE.email && <a className="button button-outline" href={`mailto:${PROFILE.email}`}>Send an email <Mail size={16} /></a>}</div></div><div className="contact-side"><span>ELSEWHERE</span><a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a>{PROFILE.linkedin && <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a>}<button onClick={handleCopy} className="copy-profile"><span>{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Profile link copied' : 'Copy GitHub link'}</span></button></div></div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="footer-brand" href="#home">S<span>.</span></a><span>DESIGNED & BUILT BY SAUNDARYA JHA</span><span>© {new Date().getFullYear()} · KEEP MAKING.</span><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={13} /></a></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);

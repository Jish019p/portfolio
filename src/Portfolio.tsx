import React, { useEffect, useState } from 'react';
import {
  FaArrowDown, FaArrowRight, FaArrowUpRightFromSquare, FaBars, FaBrain,
  FaDatabase, FaGithub, FaLinkedin, FaNetworkWired,
  FaRobot, FaServer, FaShieldHalved, FaXmark,
} from 'react-icons/fa6';
import {
  SiFastapi, SiPython, SiPostgresql, SiRabbitmq, SiReact, SiTypescript,
  SiNodedotjs, SiMongodb, SiNeo4J, SiOpensearch, SiLangchain,
  SiGooglecloud, SiTailwindcss,
} from 'react-icons/si';
import './Portfolio.css';

const skills = [
  { name: 'Python', icon: SiPython, group: 'LANGUAGE' },
  { name: 'FastAPI', icon: SiFastapi, group: 'BACKEND' },
  { name: 'Async SQLAlchemy', icon: FaDatabase, group: 'DATA' },
  { name: 'PostgreSQL', icon: SiPostgresql, group: 'DATA' },
  { name: 'OpenSearch', icon: SiOpensearch, group: 'SEARCH' },
  { name: 'Neo4j', icon: SiNeo4J, group: 'GRAPH' },
  { name: 'RabbitMQ', icon: SiRabbitmq, group: 'SYSTEMS' },
  { name: 'LangGraph', icon: FaNetworkWired, group: 'AGENTIC AI' },
  { name: 'LangChain', icon: SiLangchain, group: 'AGENTIC AI' },
  { name: 'MCP', icon: FaRobot, group: 'AGENTIC AI' },
  { name: 'Google Gemini API', icon: SiGooglecloud, group: 'LLM' },
  { name: 'Node.js', icon: SiNodedotjs, group: 'BACKEND' },
  { name: 'React', icon: SiReact, group: 'FRONTEND' },
  { name: 'TypeScript', icon: SiTypescript, group: 'LANGUAGE' },
  { name: 'MongoDB', icon: SiMongodb, group: 'DATA' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, group: 'FRONTEND' },
];

const experience = [
  {
    date: 'BACKEND ENGINEERING',
    title: 'OSINT & Digital Investigation Platform',
    text: 'Built FastAPI service modules spanning case management, PII profiling, face search, deepfake detection and trend monitoring.',
    tags: ['Python', 'FastAPI', 'Async SQLAlchemy'],
  },
  {
    date: 'DATA SYSTEMS',
    title: 'Multi-store investigation workflows',
    text: 'Connected PostgreSQL, OpenSearch and Neo4j for case records, social-content search and graph-based relationship mapping.',
    tags: ['PostgreSQL', 'OpenSearch', 'Neo4j'],
  },
  {
    date: 'AUTOMATION & SECURITY',
    title: 'Reliable, secured operations',
    text: 'Implemented JWT and database-driven RBAC, scheduled background monitoring with RabbitMQ, and generated structured intelligence reports.',
    tags: ['JWT / RBAC', 'RabbitMQ', 'APScheduler'],
  },
];

const projects = [
  {
    id: '01', title: 'BlackHole', kind: 'AI × CYBERSECURITY',
    description: 'An AI-powered security platform that brings threat signals together with context-aware analysis for phishing, malicious URLs and anomalies.',
    stack: 'Gemini API · Python · React · Node.js · MongoDB',
    icon: FaShieldHalved, href: 'https://github.com/Jish019p',
  },
  {
    id: '02', title: 'Investigation Intelligence', kind: 'BACKEND × DATA SYSTEMS',
    description: 'A service architecture for digital investigations, joining case workflows, searchable social signals, relationship graphs and automated reporting.',
    stack: 'FastAPI · PostgreSQL · OpenSearch · Neo4j · RabbitMQ',
    icon: FaNetworkWired, href: 'https://github.com/Jish019p',
  },
];

const Portfolio: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('motion-ready');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });

    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('motion-ready');
    };
  }, []);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Jishan Ansari home"><span>J</span><i>.</i>ANSARI</a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaXmark /> : <FaBars />}
        </button>
        <nav className={menuOpen ? 'navigation navigation-open' : 'navigation'} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#stack" onClick={closeMenu}>Tech stack</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <FaArrowUpRightFromSquare /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy" data-reveal="up">
          <p className="eyebrow"><span className="status-dot" /> PYTHON BACKEND ENGINEER <span className="eyebrow-divider">/</span> AGENTIC AI</p>
          <h1>Systems that<br />think<span className="accent">.</span><br /><span className="outline-text">Services that scale.</span></h1>
          <p className="hero-intro">I’m <strong>Jishan Ansari</strong> — building dependable backend systems and exploring what autonomous AI can do with them.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <FaArrowDown /></a>
            <a className="text-link" href="mailto:099jishanbusiness@gmail.com">Start a conversation <FaArrowUpRightFromSquare /></a>
          </div>
          <div className="hero-meta"><span>INDORE, INDIA</span><span>OPEN TO OPPORTUNITIES</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="core"><FaBrain /><span>INTELLIGENCE<br />IN MOTION</span></div>
          <div className="orbit-node node-api"><FaServer /><span>API</span></div>
          <div className="orbit-node node-data"><FaDatabase /><span>DATA</span></div>
          <div className="orbit-node node-agent"><FaRobot /><span>AGENT</span></div>
          <div className="art-coordinate">22.7196° N<br />75.8577° E</div>
          <div className="art-index">FIG. 01 — SYSTEM MAP</div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><FaArrowDown /></a>
      </section>

      <section className="intro-band" id="about" data-reveal="up">
        <div className="section-kicker"><span>01</span><span>THE ENGINEER</span></div>
        <div className="intro-content">
          <h2>Engineering the <span className="accent">plumbing</span><br />behind intelligent products.</h2>
          <div className="intro-detail">
            <p>I work across backend services, data systems and AI workflows—turning complex requirements into useful, reliable software. My recent work spans OSINT and digital investigation tools, from secure APIs to background orchestration and automated reporting.</p>
            <a href="#experience" className="text-link">A little more about me <FaArrowRight /></a>
          </div>
        </div>
        <div className="metrics-row">
          <div><strong>01</strong><span>END-TO-END<br />SERVICE OWNERSHIP</span></div>
          <div><strong>03</strong><span>CONNECTED<br />DATA STORES</span></div>
          <div><strong>AI<span className="accent">+</span></strong><span>AGENTIC<br />WORKFLOWS</span></div>
          <div><strong>’26</strong><span>BACHELOR’S<br />COMPLETION YEAR</span></div>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-heading">
          <div className="section-kicker"><span>02</span><span>WHAT I BUILD</span></div>
          <h2>From request<br />to <span className="accent">reliable result.</span></h2>
          <p>Backend engineering across the full path: secure access, useful data, dependable jobs and clear outputs.</p>
        </div>
        <div className="experience-list" data-reveal="up">
          {experience.map((item, index) => <article className="experience-item" key={item.title} style={{ '--reveal-index': index } as React.CSSProperties}>
            <div className="experience-date">{item.date}</div>
            <div className="experience-body"><h3>{item.title}</h3><p>{item.text}</p><div className="tag-row">{item.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div>
            <FaArrowUpRightFromSquare className="experience-arrow" />
          </article>)}
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="work-heading"><div><div className="section-kicker"><span>03</span><span>SELECTED WORK</span></div><h2>Built for the<br /><span className="accent">real world.</span></h2></div><p>Applied AI, security and backend systems.<br />A closer look at what I’ve been building.</p></div>
        <div className="project-grid">
          {projects.map(project => {
            const Icon = project.icon;
            return <article className="project-card" key={project.id} data-reveal="up" style={{ '--reveal-index': Number(project.id) - 1 } as React.CSSProperties}>
              <div className="project-visual"><div className="project-visual-grid" /><span className="project-number">{project.id} / PROJECT</span><Icon className="project-main-icon" /><div className="project-visual-label">{project.kind}</div><div className="visual-scanline" /></div>
              <div className="project-info"><div className="project-info-heading"><div><span className="project-kind">{project.kind}</span><h3>{project.title}</h3></div><a href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}><FaArrowUpRightFromSquare /></a></div><p>{project.description}</p><div className="project-stack">{project.stack}</div></div>
            </article>;
          })}
        </div>
      </section>

      <section className="stack-section" id="stack">
        <div className="stack-heading"><div className="section-kicker"><span>04</span><span>TOOLS OF THE TRADE</span></div><h2>The stack behind<br /><span className="accent">the systems.</span></h2></div>
        <div className="skills-grid">{skills.map((skill, index) => { const Icon = skill.icon; return <div className="skill-card" key={skill.name} data-reveal="up" style={{ '--reveal-index': index % 8 } as React.CSSProperties}><span className="skill-group">{skill.group}</span><Icon className="skill-icon" /><span className="skill-name">{skill.name}</span></div>; })}</div>
      </section>

      <section className="recognition-section">
        <div className="section-kicker"><span>05</span><span>BEYOND THE BUILD</span></div>
        <div className="recognition-content" data-reveal="up"><h2>Good engineering<br />is also <span className="accent">a team sport.</span></h2><div className="recognition-list">
          <div><span>01</span><p><strong>Core Team · Tech</strong><br />Echelon Dev Society, CDGI <em>2025—2026</em></p></div>
          <div><span>02</span><p><strong>Community builder</strong><br />Organized 4 events, 2+ workshops and 2 hackathons</p></div>
          <div><span>03</span><p><strong>Research · Information Security</strong><br />Paper under review at Springer Nature (SCI)</p></div>
          <div><span>04</span><p><strong>Full Stack Development</strong><br />Coursera certificate · MERN freelance work</p></div>
        </div></div>
      </section>

      <footer className="contact-section" id="contact">
        <div className="section-kicker"><span>06</span><span>HAVE A GOOD PROBLEM?</span></div>
        <div className="contact-content"><h2>Let’s build<br />something <span className="accent">that matters.</span></h2><a className="contact-email" href="mailto:099jishanbusiness@gmail.com">099jishanbusiness@gmail.com <FaArrowUpRightFromSquare /></a><div className="contact-actions">
          <a className="button button-primary" href="mailto:099jishanbusiness@gmail.com">Get in touch <FaArrowRight /></a>
          <a className="social-link" href="https://github.com/Jish019p" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
          <a className="social-link" href="https://www.linkedin.com/in/jishan-ansari-74363a280" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
        </div></div>
        <div className="footer-bottom"><a className="wordmark" href="#home"><span>J</span><i>.</i>ANSARI</a><span>BUILT WITH INTENTION · INDORE, INDIA</span><a href="#home" className="back-top">BACK TO TOP ↑</a><span>© 2026 JISHAN ANSARI</span></div>
      </footer>
    </main>
  );
};

export default Portfolio;

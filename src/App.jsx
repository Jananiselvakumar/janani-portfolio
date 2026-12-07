import './App.css'
import { useState } from 'react'
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2,
  Cpu, Database, Braces, Layers3, ExternalLink, MapPin, GraduationCap,
  Award, Sparkles, Terminal, Download, Heart, ChevronRight
} from 'lucide-react'

const projects = [
  {
    number: '01',
    name: 'StockChecky',
    category: 'AI · Full Stack',
    description: 'An AI-powered inventory management system designed to help monitor stock levels, identify low-stock items and support smarter restocking decisions.',
    stack: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'Gemini API'],
    accent: 'lavender',
    github: 'https://github.com/Jananiselvakumar',
    note: 'Gemini API integration'
  },
  {
    number: '02',
    name: 'AgroSense',
    category: 'AI · Agriculture',
    description: 'An AI-powered smart plant health advisor concept that explores image-based plant health guidance to support better crop-care decisions.',
    stack: ['Python', 'Streamlit', 'PlantVillage dataset', 'Plant.id API'],
    accent: 'sage',
    note: 'Patent publication application: 202541104809'
  },
  {
    number: '03',
    name: 'LunaBot',
    category: 'Python · Algorithms',
    description: 'A 2D autonomous lunar rover simulation that uses A* pathfinding to calculate an optimal route through a grid-based environment.',
    stack: ['Python', 'Pygame', 'A* Pathfinding'],
    accent: 'peach',
    github: 'https://github.com/Jananiselvakumar'
  },
  {
    number: '04',
    name: 'ChargeSmart',
    category: 'ECE · EV Technology',
    description: 'An AI-powered EV charging station project. The software phase focuses on the charging-station experience, with hardware implementation planned for the next phase.',
    stack: ['Flutter', 'AI-based demand prediction', 'EV charging concept'],
    accent: 'blue',
    note: 'Software phase completed · Hardware phase planned'
  }
]

const skills = [
  { icon: Braces, title: 'Programming', items: ['Java', 'Python', 'C'] },
  { icon: Code2, title: 'Web Development', items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js'] },
  { icon: Database, title: 'Database & Backend', items: ['MySQL', 'Spring Boot', 'REST APIs', 'DBMS'] },
  { icon: Cpu, title: 'ECE & Core Concepts', items: ['Embedded Systems', 'IoT', 'Hardware Interfacing', 'Network & Security'] },
  { icon: Layers3, title: 'CS Fundamentals', items: ['OOP', 'Data Structures & Algorithms'] },
  { icon: Terminal, title: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
]

const experience = [
  { role: 'Web Development Intern', org: 'Brainery Spot Technology', detail: 'Developed responsive web pages using HTML, CSS and JavaScript.' },
  { role: 'Embedded Systems Intern', org: 'Britannia Solutions', detail: 'Gained hands-on exposure to embedded systems and hardware interfacing.' },
  { role: 'Full Stack Development Virtual Internship', org: 'Infosys Springboard', detail: 'Learned front-end and back-end development concepts through practical projects.' },
]

function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const navItems = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Journey', '#journey'], ['Contact', '#contact']]

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">J.</span><span>Janani S<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero page-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="availability-dot"/> Open to opportunities</div>
            <p className="hero-kicker">HELLO, I'M JANANI S <Sparkles size={15}/></p>
            <h1>Building thoughtful<br/><span className="serif-accent">digital experiences.</span></h1>
            <p className="hero-intro">An aspiring software developer with an Electronics & Communication Engineering background, curious about the space where software, intelligent systems and real-world problem solving meet.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-quiet" href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noreferrer">Download resume <Download size={16}/></a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/Jananiselvakumar" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
              <a href="https://www.linkedin.com/in/janani-s-952439316/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
              <a href="https://leetcode.com/u/jananiselvakumar" target="_blank" rel="noreferrer"><Code2 size={17}/> LeetCode</a>
            </div>
          </div>
          <div className="hero-art" aria-label="Janani monogram illustration">
            <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
            <div className="art-card" tabIndex="0" aria-label="Janani's initials card">
              <span className="art-label">A LITTLE ABOUT ME</span>
              <div className="monogram">J<span>.</span></div>
              <div className="art-divider"/>
              <p>Curious mind.<br/>Creative builder.<br/>Lifelong learner.</p>
              <span className="art-flower">✳</span>
            </div>
            <div className="floating-note note-top"><Cpu size={17}/> ECE + Tech</div>
            <div className="floating-note note-bottom"><Code2 size={17}/> Java · React</div>
            <span className="sparkle sparkle-a">✦</span><span className="sparkle sparkle-b">✧</span>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
        </section>

        <section className="intro-strip">
          <div className="page-wrap strip-inner"><span>BASED IN</span><strong><MapPin size={15}/> Kangayam, Tamil Nadu, India</strong><i/><span>FOCUS AREAS</span><strong>Software · AI · ECE</strong></div>
        </section>

        <section className="section page-wrap about-section" id="about">
          <SectionTitle eyebrow="01 / THE PERSON BEHIND THE CODE" title={<>A little <span className="serif-accent">about me.</span></>} />
          <div className="about-grid">
            <div className="about-lead"><p className="large-copy">I enjoy turning ideas into useful, approachable technology.</p><p>I'm pursuing a B.E. in Electronics and Communication Engineering at V.S.B Engineering College, under Anna University. Alongside my ECE foundation, I've been building my skills in software development, problem-solving and full-stack technologies.</p><p>I like learning by building — from algorithm-based simulations to web applications that address practical problems. I'm looking forward to growing as a software engineer while keeping my curiosity for connected devices and intelligent systems.</p></div>
            <div className="about-facts">
              <div className="fact"><span className="fact-icon"><GraduationCap/></span><div><small>EDUCATION</small><strong>B.E. Electronics & Communication Engineering</strong><span>V.S.B Engineering College · 2023–2027</span></div></div>
              <div className="fact"><span className="fact-icon"><Award/></span><div><small>ACADEMIC SCORE</small><strong>8.45 / 10 CGPA</strong><span>As listed in my current resume</span></div></div>
              <div className="fact"><span className="fact-icon"><Sparkles/></span><div><small>INTERESTS</small><strong>Software · AI · Embedded Systems</strong><span>Exploring the intersection of disciplines</span></div></div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills"><div className="page-wrap">
          <SectionTitle eyebrow="02 / MY TOOLKIT" title={<>Skills & <span className="serif-accent">technologies.</span></>} text="A growing toolkit across software development, computer science fundamentals and electronics."/>
          <div className="skills-grid">{skills.map(({icon: Icon, title, items}) => <article className="skill-card" key={title}><div className="skill-icon"><Icon size={20}/></div><h3>{title}</h3><div className="chips">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
        </div></section>

        <section className="section page-wrap projects-section" id="projects">
          <SectionTitle eyebrow="03 / SELECTED WORK" title={<>Things I've <span className="serif-accent">built.</span></>} text="A selection of academic and personal projects where I explore ideas through code."/>
          <div className="projects-list">{projects.map(project => <article className={`project-card ${project.accent}`} key={project.name}>
            <div className="project-number">{project.number}</div>
            <div className="project-main"><div className="project-meta">{project.category}</div><h3>{project.name}</h3><p>{project.description}</p><div className="chips project-chips">{project.stack.map(s => <span key={s}>{s}</span>)}</div>{project.note && <div className="project-note"><Sparkles size={14}/>{project.note}</div>}</div>
            <a className="project-link" href={project.github || '#contact'} target={project.github ? '_blank' : undefined} rel={project.github ? 'noreferrer' : undefined} aria-label={`View ${project.name} details`}><ArrowUpRight/></a>
          </article>)}</div>
          <p className="project-footnote">Project descriptions reflect the work and implementation stage noted in my portfolio materials. More details can be shared during a conversation.</p>
        </section>

        <section className="section journey-section" id="journey"><div className="page-wrap journey-grid">
          <div><SectionTitle eyebrow="04 / LEARNING IN MOTION" title={<>My <span className="serif-accent">journey.</span></>} text="Experiences that have helped me build practical foundations and keep learning."/>
            <div className="timeline">{experience.map((item, i) => <div className="timeline-item" key={item.org}><span className="timeline-dot"/><div><small>0{i+1} / EXPERIENCE</small><h3>{item.role}</h3><strong>{item.org}</strong><p>{item.detail}</p></div></div>)}</div>
          </div>
          <aside className="journey-aside">
            <div className="aside-card"><span className="aside-icon"><Award/></span><span className="eyebrow">CERTIFICATIONS</span><ul><li>Python for Data Science — NPTEL</li><li>Basics of SQL — SoloLearn</li><li>GUVI Certified Java Developer</li></ul></div>
            <div className="aside-card"><span className="aside-icon"><Sparkles/></span><span className="eyebrow">HIGHLIGHTS</span><ul><li>First Prize — Quiz Competition, Sri Eshwar College of Engineering</li><li>100/100 in Computer Science in Higher Secondary Board Examination</li><li>Published patent application — AgroSense: AI Powered Smart Plant Health Advisor</li><li>Presented papers on Emotion Study Companion and Fake Image Detection</li></ul></div>
          </aside>
        </div></section>

        <section className="section page-wrap contact-section" id="contact">
          <div className="contact-card"><div className="contact-decoration">✳</div><span className="eyebrow">05 / LET'S CONNECT</span><h2>Have an idea?<br/><span className="serif-accent">Let's make it happen.</span></h2><p>I'm always happy to connect, learn about opportunities and talk about technology, projects or ideas.</p><a className="button button-primary" href="mailto:jananijaanuselvan@gmail.com">Say hello <ArrowUpRight size={17}/></a>
            <div className="contact-links"><a href="mailto:jananijaanuselvan@gmail.com"><Mail size={16}/> jananijaanuselvan@gmail.com</a><a href="https://www.linkedin.com/in/janani-s-952439316/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a href="https://github.com/Jananiselvakumar" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a></div>
          </div>
        </section>

        <section className="closing-portrait page-wrap" aria-label="Aesthetic illustration of a girl working on a laptop">
          <img className="closing-scene" src={`${import.meta.env.BASE_URL}janani-laptop-girl.jpg`} alt="Pastel illustration of a girl with long black hair coding on her laptop at a cozy desk" />
          <div className="closing-copy">
            <span className="eyebrow">A LITTLE MORE ABOUT ME</span>
            <h2>Ideas take shape<br/><span className="serif-accent">one line at a time.</span></h2>
            <p>A little space to dream, design and keep creating. Thanks for visiting my corner of the internet.</p>
            <span className="closing-tagline">DREAM <i>·</i> DESIGN <i>·</i> BUILD <b>✦</b></span>
          </div>
          <span className="closing-sparkle closing-sparkle-one" aria-hidden="true">✧</span>
          <span className="closing-sparkle closing-sparkle-two" aria-hidden="true">✦</span>
        </section>
      </main>
      <footer className="footer page-wrap"><a className="brand" href="#home"><span className="brand-mark">J.</span><span>Janani S<span className="brand-dot">.</span></span></a><span>Designed with care <Heart size={13}/> · © {new Date().getFullYear()} Janani S</span><a href="#home" className="back-top">Back to top <ChevronRight size={14}/></a></footer>
    </>
  )
}

export default App


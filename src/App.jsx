import { useEffect, useState } from 'react'
const projects = [
  {
    title: 'TaskFlow',
    description:
      'Full-stack Kanban app with real-time WebSocket collaboration, team-based task visibility and role-based access control.',
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    link: 'https://github.com/Srujan163/taskflow',
  },
  {
    title: 'DubCraft',
    description:
      'AI video dubbing pipeline that transcribes and translates YouTube videos, then re-voices them in English.',
    tech: ['Python', 'faster-whisper', 'edge-tts', 'FFmpeg', 'Gradio'],
    link: 'https://github.com/Srujan163/dubcraft',
  },
  {
    title: 'Credit Chain Ledger',
    description:
      'Credit ledger web app built with React, TypeScript, Tailwind CSS and Supabase.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    link: '',
  },
  {
    title: 'Smart Attendance System',
    description:
      'Face-recognition attendance system that marks presence automatically using computer vision.',
    tech: ['Python', 'OpenCV', 'face_recognition'],
    link: '',
  },
]
const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'Redis', 'REST APIs'],
  },
  {
    title: 'Data & AI',
    skills: ['Python', 'SQL', 'Power BI', 'Tableau', 'BigQuery', 'OpenCV'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Supabase', 'FFmpeg'],
  },
]

function App() {
  const openEmail = (event) => {
    const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);
    if (!isMobile) {
      event.preventDefault();
      window.open(
        'https://mail.google.com/mail/?view=cm&fs=1&to=srujanlh07@gmail.com',
        '_blank'
      );
    }
  };
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])
  const [copied, setCopied] = useState(false)

const copyEmail = async () => {
  await navigator.clipboard.writeText('srujanlh07@gmail.com')
  setCopied(true)
  setTimeout(() => setCopied(false), 2000)
}
  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="logo">Srujan.</a>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <p className="eyebrow">Welcome! I'm Srujan</p>
          <h1>I build <span className="gradient-text">full-stack & AI</span> apps.</h1>
          <p className="hero-text">
            AI & Data Science student at Navkis College of Engineering,
            building real projects with React, FastAPI, Python and data tools.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn primary">View Projects</a>
            <a href="https://github.com/Srujan163" className="btn">
              GitHub
            </a>
          </div>
        </section>

        <section id="about" className="reveal">
  <h2>About Me</h2>
  <p className="section-text">
    I'm pursuing my B.E. in Artificial Intelligence and Data Science at
    Navkis College of Engineering. I build full-stack web apps and AI
    tools, and I'm starting a Google Data Analytics internship with
    VisionAstraa in January 2027. My goal is simple: turn projects into
    proof, and proof into opportunities.
  </p>

  <div className="cards">
    <div className="card">
      <h3>Full-Stack Development</h3>
      <p>Building complete web apps with React, TypeScript, Node.js, FastAPI and PostgreSQL.</p>
    </div>

    <div className="card">
      <h3>AI & Data Analytics</h3>
      <p>Working with Python, SQL, Power BI, Tableau and BigQuery to turn data into decisions.</p>
    </div>

    <div className="card">
      <h3>Building Real Projects</h3>
      <p>Shipping projects like TaskFlow and DubCraft instead of only watching tutorials.</p>
    </div>
  </div>
</section>
        <section id="projects" className="reveal">
  <h2>Featured Projects</h2>
  <div className="cards">
    {projects.map((project, index) => (
      <article className="card project-card" key={project.title}>
        <p className="project-number">0{index + 1}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">
          {project.tech.map((item) => (
            <span className="tag" key={item}>{item}</span>
          ))}
        </div>
        {project.link ? (
          <a className="project-link" href={project.link}>
            View on GitHub →
          </a>
        ) : (
          <span className="project-link muted">GitHub link coming soon</span>
        )}
      </article>
    ))}
  </div>
</section>
        <section id="skills" className="reveal">
  <h2>Skills & Expertise</h2>
  <div className="cards">
    {skillGroups.map((group) => (
      <div className="card" key={group.title}>
        <h3>{group.title}</h3>
        <div className="tags">
          {group.skills.map((skill) => (
            <span className="tag" key={skill}>{skill}</span>
          ))}
        </div>
      </div>
    ))}
  </div>
</section>
        <section id="contact" className="reveal">
  <h2>Get In Touch</h2>
  <p className="section-text">
    I'm open to internships, collaborations and interesting projects.
    The fastest way to reach me is email or LinkedIn.
  </p>
  <div className="contact-card">
  <a href="mailto:srujanlh07@gmail.com" className="contact-row" onClick={openEmail}>
  <span className="contact-icon">✉️</span>
  <span>
    <strong>Email</strong>
    <small>srujanlh07@gmail.com</small>
  </span>
</a>

  <div className="contact-row">
    <span className="contact-icon">📍</span>
    <span>
      <strong>Location</strong>
      <small>Hassan, Karnataka, India</small>
    </span>
  </div>

  <a className="contact-row" href="https://www.linkedin.com/in/srujan-lh-8aa932379">
    <span className="contact-icon">💼</span>
    <span>
      <strong>LinkedIn</strong>
      <small>linkedin.com/in/srujan-lh-8aa932379</small>
    </span>
  </a>

  <a className="contact-row" href="https://github.com/Srujan163">
    <span className="contact-icon">🐙</span>
    <span>
      <strong>GitHub</strong>
      <small>github.com/Srujan163</small>
    </span>
  </a>
</div>
</section>
<section className="connect reveal">
  <div className="profile-wrap">
    <img src="/profile.jpg" alt="Srujan L H" className="profile-pic" />
  </div>
  <h2>Let's Connect</h2>
  <p className="section-text connect-text">
    Open to internships, collaborations, and building cool things together.
    My inbox is always open — say hello!
  </p>
  <div className="hero-buttons connect-buttons">
    <a href="mailto:srujanlh07@gmail.com" className="btn primary" onClick={openEmail}>
      Email Me
    </a>
    <a href="https://www.linkedin.com/in/srujan-lh-8aa932379" className="btn">
      LinkedIn
    </a>
    <a href="https://github.com/Srujan163" className="btn">
      GitHub
    </a>
  </div>
</section>
      </main>
      <footer className="footer">
  <p>© 2026 Srujan L H · Built with React & Vite</p>
</footer>
    </div>
  )
}

export default App
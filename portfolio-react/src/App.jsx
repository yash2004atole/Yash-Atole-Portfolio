import React, { useEffect, useState } from 'react';
import profileImage from '../yash.jpeg';
import resumeFile from '../ATS_ResumeY.pdf';
import './styles.css';

const navigationItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'cv', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certs', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver((entries) => {
      const currentSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (currentSection) setActiveSection(currentSection.target.id);
    }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });

    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav id="navbar">
    <div className="container d-flex align-items-center justify-content-between py-3">
      <a href="#home" className="brand" style={{color: "rgb(210, 208, 195)"}}>YASH<span style={{color: "rgb(192, 154, 160)"}}>.</span></a>
      <ul className={menuOpen ? "nav-links open" : "nav-links"} id="navLinks">
        {navigationItems.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={activeSection === id ? 'active' : ''}
              aria-current={activeSection === id ? 'location' : undefined}
              onClick={() => {
                setActiveSection(id);
                setMenuOpen(false);
              }}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <button className="nav-btn" id="navbtn" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span></span><span></span><span></span></button>
    </div>
  </nav>
  );
}

function HomeSection() {
  return (
    <section id="home" className="section">
    <div className="mesh-gradient"></div>
    <div className="container position-relative" style={{zIndex: "1"}}>
      <div className="row align-items-center">
       
        <div className="col-lg-7">
          <div className="single-img">
             Available for Work
          </div>
          <h1 className="img-name">
            <span className="line1" style={{color: "#c4edf1ce"}}>Yash Raju</span>
            <span className="line2" style={{color: "#5cbad3c1"}}>Atole</span>
          </h1>
          <p className="text" style={{color: "skyblue"}}><i className="fab fa-java me-2"></i>Java Full Stack Developer</p>
          <p className="skill">
            Detail-oriented Java Full Stack Developer with six months of internship experience building scalable,
            role-based web applications and RESTful APIs. Proficient in Java 21, Spring Boot, Spring Security,
            JPA/Hibernate, PostgreSQL, MySQL, and React.
          </p>
          <div className="a-tag">
            <a href={resumeFile} download="ATS_ResumeY.pdf" className="cv"><span><i className="fa fa-download me-2"></i>Download CV</span></a>
            <a href="#projects" className="prct"><i className="fa fa-folder-open me-2"></i>My Projects</a>
            <a href="#contact" className="prct"><i className="fa fa-envelope me-2"></i>Contact Me</a>
          </div>
          <div className="details">
            <a href="mailto:yashatole2004@gmail.com" className="details-ico" title="Email"><i className="fa fa-envelope"></i></a>
            <a href="https://github.com/yash2004atole" target="_blank" className="details-ico" title="GitHub" rel="noopener noreferrer"><i className="fab fa-github"></i></a>
            <a href="https://linkedin.com/in/yash-atole-3a023a279" target="_blank" className="details-ico"
              title="LinkedIn" rel="noopener noreferrer"><i className="fab fa-linkedin-in"></i></a>
            <a href="tel:+918999170317" className="details-ico" title="Call"><i className="fa fa-phone"></i></a>
          </div>
        </div>
       
        <div className="col-lg-5 d-flex justify-content-center mt-5 mt-lg-0">
          <div className="photo">
            
            
            <div className="frame">
              
              <div className="imgs" id="Photo">
                <img src={profileImage} alt="Yash Raju Atole" id="photoImg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section">
    <div className="container">
      <div className="row align-items-center gy-5">
        <div className="col-lg-5 reveal-l">
          <p className="s-label">01 — About Me</p>
          <h2 className="s-title">Who I <span>Am</span></h2>
          <p style={{color: "var(--muted)", lineHeight: "1.9", fontSize: ".88rem", marginBottom: "1rem"}}>
            Hi! I'm <strong style={{color: "rgb(195, 129, 129)"}}>Yash Atole</strong>, a Java Full Stack Developer based in
            Pune, Maharashtra. I completed a six-month internship at <strong style={{color: "rgb(206, 212, 212)"}}>Cravita
              Technology Pvt. Ltd.</strong> and hold a B.Sc. in Information Technology.
          </p>
          <p style={{color: "rgb(252, 239, 224)", lineHeight: "1.9", fontSize: ".88rem"}}>
            I build secure Spring Boot services and responsive React interfaces, integrating REST APIs, government data,
            and local multilingual AI models. I value clean architecture, collaborative workflows, and reliable delivery.
          </p>
        </div>
        <div className="col-lg-7 reveal-r">
          <div className="row g-3 mb-4">
            <div className="col-4">
              <div className="box1">
                <div className="stat1" >06</div>
                <div className="stat2">Months Internship</div>
              </div>
            </div>
            <div className="col-4">
              <div className="box2">
                <div className="stat1" >01</div>
                <div className="stat2">Key Project</div>
              </div>
            </div>
            <div className="col-4">
              <div className="box3">
                <div className="stat1">21</div>
                <div className="stat2">Java Version</div>
              </div>
            </div>
          </div>
          <div style={{background: "linear-gradient(10deg,rgba(61, 59, 53, 0.753))", border: "1px solid white", borderRadius: "10px", padding: "1.5rem"}}>
            <div className="info1"><i className="fa fa-user"></i><span className="lbl">Full Name</span><span className="val">Yash
                Raju Atole</span></div>
            <div className="info1"><i className="fa fa-phone"></i><span className="lbl">Phone</span><span className="val">+91
                8999170317</span></div>
            <div className="info1"><i className="fa fa-envelope"></i><span className="lbl">Email</span><span
                className="val">yashatole2004@gmail.com</span></div>
            <div className="info1"><i className="fab fa-linkedin"></i><span className="lbl">LinkedIn</span><span
                className="val">yash-atole-3a023a279</span></div>
            <div className="info1"><i className="fab fa-github"></i><span className="lbl">GitHub</span><span
                className="val">yash2004atole</span></div>
            <div className="info1"><i className="fa fa-map-marker-alt"></i><span className="lbl">Location</span><span
                className="val">Pune, Maharashtra, India</span></div>
            <div className="item1" style={{border: "none"}}><i className="fa fa-circle"
                style={{color: "rgb(69, 146, 69)", fontSize: ".6rem"}}></i><span className="lbl">Status</span><span className="val"
                style={{color: "rgb(177, 189, 177)", fontWeight: "700"}}>✓ Open to Opportunities</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
}

function ExperienceSection() {
  return (
    <section id="cv" className="section">
    <div className="container">
      <div className="row gy-5">
        <div className="col-lg-6 reveal-l">
          <p className="s-label" >02 — Experience</p>
          <h2 className="s-title">Work <span>Experience</span></h2>
          <div className="tl">
            <div className="tl-item">
              <div className="tl-card">
                <div className="tl-yr">6-Month Internship · Completed</div>
                <div className="tl-co">Java Full Stack Developer Intern</div>
                <div className="tl-role"><i className="fa fa-map-marker-alt me-1"></i>Cravita Technology Pvt. Ltd. · Pune, Maharashtra</div>
                <ul className="tl-pts ps-3">
                  <li>Developed and maintained full-stack Java applications using Spring Boot, REST APIs, JPA/Hibernate, PostgreSQL, and MySQL.</li>
                  <li>Implemented backend CRUD operations, input validation, and role-based access control.</li>
                  <li>Used Git and GitHub for repository management, branching, and collaborative workflows.</li>
                  <li>Collaborated with teammates, strengthened debugging skills, and delivered work to project deadlines.</li>
                </ul>
              </div>
            </div>
          </div>
          <a href={resumeFile} download="ATS_ResumeY.pdf" className="cv-btn"><i className="fa fa-file-pdf me-2"></i>Download Full CV</a>
        </div>
    </div>
    </div>
  </section>
  );
}

const skillGroups = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Java 21 (Core & Advanced)', icon: 'fab fa-java', color: '#f89820' },
      { name: 'Python', icon: 'fab fa-python', color: '#3776ab' },
      { name: 'C#', icon: 'fa fa-code', color: '#9b59b6' },
      { name: 'SQL', icon: 'fa fa-database', color: '#4479a1' },
      { name: 'JavaScript (ES6+)', icon: 'fab fa-js-square', color: '#f7df1e' },
    ],
  },
  {
    title: 'Frameworks & Web',
    skills: [
      { name: 'Spring Boot', icon: 'fa fa-leaf', color: 'var(--green)' },
      { name: 'Spring Security (JWT)', icon: 'fa fa-lock', color: 'var(--green)' },
      { name: 'Spring Data JPA', icon: 'fa fa-database', color: '#4479a1' },
      { name: 'Hibernate', icon: 'fa fa-database', color: '#bca46a' },
      { name: 'React 18', icon: 'fab fa-react', color: '#61dafb' },
      { name: 'Vite 6', icon: 'fa fa-bolt', color: '#bd8bff' },
      { name: 'React Router', icon: 'fa fa-route', color: '#f06a6a' },
      { name: 'Axios', icon: 'fa fa-exchange-alt', color: 'var(--cyan)' },
      { name: 'HTML5', icon: 'fab fa-html5', color: '#e34c26' },
      { name: 'CSS3', icon: 'fab fa-css3-alt', color: '#264de4' },
    ],
  },
  {
    title: 'Databases & Tools',
    skills: [
      { name: 'PostgreSQL', icon: 'fa fa-database', color: '#336791' },
      { name: 'MySQL', icon: 'fa fa-database', color: '#4479a1' },
      { name: 'Maven', icon: 'fa fa-cube', color: '#c9473a' },
      { name: 'Git', icon: 'fab fa-git-alt', color: '#f05032' },
      { name: 'GitHub', icon: 'fab fa-github', color: '#fff' },
      { name: 'Postman', icon: 'fa fa-paper-plane', color: '#ff6c37' },
      { name: 'pgAdmin 4', icon: 'fa fa-database', color: '#336791' },
      { name: 'XAMPP', icon: 'fa fa-server', color: 'var(--muted)' },
    ],
  },
  {
    title: 'AI, APIs & Concepts',
    skills: [
      { name: 'Ollama (qwen2.5:3b)', icon: 'fa fa-brain', color: 'var(--pink)' },
      { name: 'REST APIs', icon: 'fa fa-exchange-alt', color: 'var(--cyan)' },
      { name: 'RBAC', icon: 'fa fa-user-shield', color: 'var(--purple2)' },
      { name: 'CORS', icon: 'fa fa-globe', color: 'var(--cyan)' },
      { name: 'CRUD', icon: 'fa fa-database', color: '#4479a1' },
      { name: 'SMTP Mail', icon: 'fa fa-envelope', color: 'var(--purple2)' },
      { name: 'Responsive Design', icon: 'fa fa-mobile-alt', color: 'var(--cyan)' },
    ],
  },
];

function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container reveal">
        <div className="text-center mb-5">
          <p className="s-label">03 — Skills</p>
          <h2 className="s-title" style={{marginBottom: ".4rem"}}>My <span>Toolkit</span></h2>
          <p style={{color: "rgb(131, 121, 141)", fontSize: ".85rem"}}>Technologies and tools from my full-stack work</p>
        </div>
        <div className="row g-4">
          {skillGroups.map(({ title, skills }) => (
            <div className="col-lg-6" key={title}>
              <p className="skill-cat-ttl">{title}</p>
              <div>
                {skills.map(({ name, icon, color }) => (
                  <span className="skill-pill" key={name}>
                    <i className={icon} style={{color}} aria-hidden="true"></i>{name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'java', label: 'Java' },
  { id: 'react', label: 'React' },
  { id: 'tools', label: 'Tools' },
];

const projects = [
  {
    id: 'homesteader',
    icon: '🌾',
    name: 'Homesteader (HomeTraders)',
    stack: 'Java 21 · Spring Boot 4.1.1 · PostgreSQL · React 18',
    categories: ['java', 'react', 'tools'],
    description: 'Built a three-tier agricultural platform with English, Marathi, and Hindi interfaces for farmers, agencies, administrators, and buyers. Implemented stateless JWT authentication with BCrypt across 12 PostgreSQL tables and an offline-first Ollama farming assistant. Integrated cached data.gov.in mandi prices, UPI QR/UTR and COD purchases, soil and training workflows, and resilient Gmail SMTP registration notifications.',
    tags: ['Spring Security/JWT', 'JPA/Hibernate', 'Ollama', 'data.gov.in', 'UPI/COD', 'SMTP'],
  },
  {
    id: 'repositories',
    icon: '🔧',
    name: 'GitHub Repository Manager',
    stack: 'Git · GitHub · Version Control',
    categories: ['tools'],
    description: 'Used Git and GitHub during the Cravita Technology internship for repository management, branching, and collaborative development workflows.',
    tags: ['Git', 'GitHub', 'Version Control', 'Collaboration'],
  },
];

function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const visibleProjects = projects.filter((project) => (
    activeFilter === 'all' || project.categories.includes(activeFilter)
  ));

  useEffect(() => {
    const cards = document.querySelectorAll('#projects .project-card-reveal');
    if (!('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('on'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('on');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [activeFilter]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <p className="s-label">04 — Projects</p>
          <h2 className="s-title" style={{marginBottom: ".4rem"}}>Featured <span>Projects</span></h2>
          <p style={{color: "var(--muted)", fontSize: ".85rem"}}>Real-world applications I've built & currently building</p>
        </div>
        <div className="project-filters" role="group" aria-label="Filter projects">
          {projectFilters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={activeFilter === id ? 'project-filter active' : 'project-filter'}
              aria-pressed={activeFilter === id}
              onClick={() => setActiveFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="row g-4" aria-live="polite">
          {visibleProjects.map((project) => (
            <div className="col-md-6 col-lg-4 project-card-reveal reveal" key={project.id}>
              <article className="proj-card">
                <div className="proj-head">
                  <div className="proj-icon-wrap">{project.icon}</div>
                  <div className="proj-name">{project.name}</div>
                  <div className="proj-stack">
                    {project.stack}
                    {project.status && <span className="project-status"> · {project.status}</span>}
                  </div>
                </div>
                <div className="proj-body">
                  <p>{project.description}</p>
                  <div className="proj-tags">
                    {project.tags.map((tag) => <span className="proj-tag" key={tag}>{tag}</span>)}
                    {project.statusBadge && <span className="proj-tag active">{project.statusBadge}</span>}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section id="education" className="section">
    <div className="container">
      <div className="text-center mb-5 reveal">
        <p className="s-label">05 — Education</p>
        <h2 className="s-title" style={{marginBottom: ".4rem"}}>Academic <span>Journey</span></h2>
      </div>
      <div className="row g-4">
        
        <div className="col-md-6 col-lg-3 reveal">
          <div className="edu-card">
            <div className="edu-top">
              <div className="edu-ico">🏛️</div>
              <div className="edu-yr">2026 · Training</div>
              <div className="edu-deg">Full Stack Java Developer Program</div>
              <div className="edu-inst">Fortune Cloud Technologies · Shivajinagar, Pune</div>
            </div>
            <div className="edu-body">
              <p>Full Stack Java Developer Program completed in 2026, covering Java, Spring Boot, web development, and
                database integration.</p>
              <div className="mt-2"><span className="badge-chip">Java 21</span><span className="badge-chip">Spring Boot</span><span
                  className="badge-chip">React</span></div>
            </div>
          </div>
        </div>
        
        <div className="col-md-6 col-lg-3 reveal">
          <div className="edu-card">
            <div className="edu-top">
              <div className="edu-ico">🎓</div>
              <div className="edu-yr">Passed / 2026</div>
              <div className="edu-deg">B.Sc. — Information Technology</div>
              <div className="edu-inst">Zulal Bhilajirao Patil College · Deopur, Dhule</div>
            </div>
            <div className="edu-body">
              <p>Bachelor of Science in IT from Dhule College. Core subjects: DSA, DBMS, OOP, Networks, Software
                Engineering.</p>
              <div className="mt-2"><span className="badge-chip">B.Sc. IT</span><span className="badge-chip">Dhule</span></div>
            </div>
          </div>
        </div>
        
        <div className="col-md-6 col-lg-3 reveal">
          <div className="edu-card">
            <div className="edu-top">
              <div className="edu-ico">📘</div>
              <div className="edu-yr">Completed · HSC</div>
              <div className="edu-deg">HSC — Physics, Chemistry, Maths</div>
              <div className="edu-inst">Vidyawardhini Art and Science College · Dhule</div>
            </div>
            <div className="edu-body">
              <p>Completed Higher Secondary with Science stream (PCM). Built strong analytical and mathematical
                foundations.</p>
              <div className="mt-2"><span className="badge-chip">HSC</span><span className="badge-chip">Science</span><span
                  className="badge-chip">PCM</span></div>
            </div>
          </div>
        </div>
        
        <div className="col-md-6 col-lg-3 reveal">
          <div className="edu-card">
            <div className="edu-top">
              <div className="edu-ico">📗</div>
              <div className="edu-yr">Completed · SSC</div>
              <div className="edu-deg">SSC — 10th Standard</div>
              <div className="edu-inst">Shree Pimpladevi Madhyamik Vidyalay · Mohadi, Dhule</div>
            </div>
            <div className="edu-body">
              <p>Completed secondary schooling with distinction. Developed early interest in computers, mathematics, and
                logical reasoning.</p>
              <div className="mt-2"><span className="badge-chip">SSC</span><span className="badge-chip">Mohadi</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
}

function CertificatesSection() {
  return (
    <section id="certs" className="section">
    <div className="container">
      <div className="text-center mb-5 reveal">
        <p className="s-label">06 — Certificates</p>
        <h2 className="s-title" style={{marginBottom: ".4rem"}}>My <span>Credentials</span></h2>
      </div>
      <div className="row g-3">
        <div className="col-md-6 col-lg-4 reveal">
          <div className="cert-card">
            <div className="cert-ico"><i className="fa fa-certificate"></i></div>
            <div>
              <div className="cert-name">Java Full Stack Developer Internship Certificate</div>
              <div className="cert-from">Cravita Technology Pvt. Ltd. · 6-Month Internship</div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-4 reveal">
          <div className="cert-card">
            <div className="cert-ico"><i className="fa fa-brain"></i></div>
            <div>
              <div className="cert-name">GenAI-Powered Data Analytics</div>
              <div className="cert-from">Tata · Forage Virtual Experience Program</div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-4 reveal">
          <div className="cert-card">
            <div className="cert-ico"><i className="fa fa-keyboard"></i></div>
            <div>
              <div className="cert-name">Typing Certification</div>
              <div className="cert-from">30 WPM</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
}

function ContactSection() {
  const [emailLink, setEmailLink] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const subject = String(formData.get('subject') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    setEmailLink(`mailto:yashatole2004@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  return (
    <section id="contact" className="section">
    <div className="container">
      <div className="row gy-5">
        <div className="col-lg-5 reveal-l">
          <p className="s-label">07 — Contact</p>
          <h2 className="s-title">Let's <span>Connect</span></h2>
          <p style={{color: "var(--muted)", lineHeight: "1.9", fontSize: ".88rem", marginBottom: "1.5rem"}}>
            I'm actively seeking full-time Java Full Stack Developer roles. Whether it's a job opportunity, project
            collaboration, or just a hello — reach out!
          </p>
          <div className="contact-block">
            <a href="tel:+918999170317" className="c-item" style={{color: "inherit"}}>
              <div className="c-ico"><i className="fa fa-phone"></i></div>
              <div>
                <div className="c-lbl">Phone</div>
                <div className="c-val">+91 8999170317</div>
              </div>
            </a>
            <a href="mailto:yashatole2004@gmail.com" className="c-item" style={{color: "inherit"}}>
              <div className="c-ico"><i className="fa fa-envelope"></i></div>
              <div>
                <div className="c-lbl">Email</div>
                <div className="c-val">yashatole2004@gmail.com</div>
              </div>
            </a>
            <a href="https://linkedin.com/in/yash-atole-3a023a279" target="_blank" className="c-item"
              style={{color: "inherit"}} rel="noopener noreferrer">
              <div className="c-ico"><i className="fab fa-linkedin-in"></i></div>
              <div>
                <div className="c-lbl">LinkedIn</div>
                <div className="c-val">yash-atole-3a023a279</div>
              </div>
            </a>
            <a href="https://github.com/yash2004atole" target="_blank" className="c-item" style={{color: "inherit"}} rel="noopener noreferrer">
              <div className="c-ico"><i className="fab fa-github"></i></div>
              <div>
                <div className="c-lbl">GitHub</div>
                <div className="c-val">yash2004atole</div>
              </div>
            </a>
            <div className="c-item" style={{color: "inherit", cursor: "default"}}>
              <div className="c-ico"><i className="fa fa-map-marker-alt"></i></div>
              <div>
                <div className="c-lbl">Location</div>
                <div className="c-val">Pune, Maharashtra, India</div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 offset-lg-1 reveal-r">
          <div className="contact-block">
            <h5 style={{color: "#fff", fontWeight: "700", marginBottom: "1.4rem", fontFamily: "'Space Grotesk',sans-serif"}}><i
                className="fa fa-paper-plane me-2" style={{color: "var(--purple2)"}}></i>Send a Message</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-lbl" htmlFor="contact-name">Your Name</label>
                <input id="contact-name" name="name" type="text" className="form-i" placeholder="Yash Atole" autoComplete="name" required />
              </div>
              <div className="mb-3">
                <label className="form-lbl" htmlFor="contact-email">Email</label>
                <input id="contact-email" name="email" type="email" className="form-i" placeholder="yash@example.com" autoComplete="email" required />
              </div>
              <div className="mb-3">
                <label className="form-lbl" htmlFor="contact-subject">Subject</label>
                <input id="contact-subject" name="subject" type="text" className="form-i" placeholder="Job Opportunity / Project" required />
              </div>
              <div className="mb-3">
                <label className="form-lbl" htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows="4" className="form-i" placeholder="Hello Yash, I'd like to discuss..." required />
              </div>
              <button className="send-btn" type="submit"><i className="fa fa-paper-plane me-2"></i>Prepare Email</button>
              <p className="form-note">This opens your email app; the message is sent only after you press Send there.</p>
              {emailLink && (
                <p className="mailto-result" role="status">
                  <a href={emailLink}>Open your email app with this message</a>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
}

function Footer() {
  return (
    <footer>
    <p>Designed & Developed with ❤️ by <span>Yash Atole</span> · Java Full Stack Developer · © 2026</p>
  </footer>
  );
}

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal, .reveal-l, .reveal-r');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('on'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('on');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateBackToTop = () => setShowBackToTop(window.scrollY > 300);
    updateBackToTop();
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    return () => window.removeEventListener('scroll', updateBackToTop);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <HomeSection />
        <AboutSection />
        <div className="grad-line" />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <div className="grad-line" />
        <EducationSection />
        <CertificatesSection />
        <div className="grad-line" />
        <ContactSection />
      </main>
      <Footer />
      <button
        id="btt"
        className={showBackToTop ? 'show' : ''}
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <i className="fa fa-arrow-up" aria-hidden="true" />
      </button>
    </>
  );
}

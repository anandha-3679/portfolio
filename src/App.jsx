import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Users,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  LEADERSHIP,
  PROFILE,
  PROJECTS,
  SERVICES,
  SKILLS,
} from './data/portfolioData';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80',
];

const PROJECT_IMAGES = {
  'chia-app':
    'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80',
  'voice-agent':
    'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=800&q=80',
  'annotation-platform':
    'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=800&q=80',
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('Experience');
  const [copied, setCopied] = useState('');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: SERVICES[0].title,
    budget: '$500 – $1,500',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const categories = ['All', 'AI & Automation', 'Health Tech'];
  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Freelance Inquiry: ${formState.service} (${formState.budget})`
    );
    const body = encodeURIComponent(
      `Hi Anandha,\n\nName: ${formState.name}\nEmail: ${formState.email}\nService: ${formState.service}\nBudget: ${formState.budget}\n\nProject Details:\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      {/* Editorial Top Navigation */}
      <header className="editorial-nav">
        <div className="editorial-nav-inner">
          <a href="#" className="font-display" style={{ fontWeight: 700, fontSize: '1.05rem', textTransform: 'uppercase' }}>
            {PROFILE.shortName}
          </a>

          <nav className="nav-links">
            <a href="#about">About Me</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#background">Credentials</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="btn btn-primary" style={{ padding: '0.5rem 1.05rem' }}>
            Hire Me
          </a>
        </div>
      </header>

      <div className="page-frame">
        {/* 4-Column Hero Photo Strip */}
        <div className="hero-strip">
          {HERO_IMAGES.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt="Editorial workspace"
              className="hero-strip-img"
            />
          ))}
        </div>

        {/* Mega Editorial Header */}
        <section className="hero-banner">
          <h1 className="hero-mega-title">PORTFOLIO</h1>
          <p className="hero-sub">
            {PROFILE.name} — Websites, Testing, AI &amp; Health Informatics
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Start a Project <ArrowRight size={15} />
            </a>
            <a href="#projects" className="btn btn-secondary">
              View Deployed Work
            </a>
            <a href={PROFILE.cvUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <Download size={15} /> Download CV
            </a>
          </div>
        </section>

        {/* About Me Split Section */}
        <section id="about" className="editorial-section">
          <div className="vertical-rail">
            <span className="vertical-label">ABOUT ME</span>
          </div>
          <div className="section-body">
            <div className="split-grid">
              <img
                src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=900&q=80"
                alt="Minimalist desk setup"
                className="editorial-photo"
              />
              <div>
                <span className="tag" style={{ marginBottom: '1rem' }}>
                  {PROFILE.availability}
                </span>
                <h2 style={{ fontSize: '2.1rem', marginBottom: '1rem', lineHeight: 1.15 }}>
                  Engineering reliable websites, automated tests &amp; AI systems.
                </h2>
                <p style={{ color: 'var(--ink-muted)', marginBottom: '1.25rem' }}>
                  I&apos;m <strong>{PROFILE.name}</strong>, an M.Sc. Health Informatics student,
                  4× Gold Medalist (9.31 GPA), and AI &amp; Automation Engineer based in{' '}
                  {PROFILE.location}. I help startups and businesses launch fast, SEO-ready
                  websites with rate limiting, thorough testing, and intelligent AI workflows.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.85rem' }}>
                  {PROFILE.stats.map((stat) => (
                    <div key={stat.label} style={{ border: '1px solid var(--border)', padding: '0.85rem', background: 'var(--bg)' }}>
                      <div className="font-display" style={{ fontSize: '1.4rem', fontWeight: 700 }}>
                        {stat.value}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="editorial-section">
          <div className="vertical-rail">
            <span className="vertical-label">SERVICES</span>
          </div>
          <div className="section-body">
            <div style={{ marginBottom: '2rem' }}>
              <span className="tag" style={{ marginBottom: '0.6rem' }}>What I Build</span>
              <h2 style={{ fontSize: '2.1rem' }}>Freelance Services</h2>
            </div>

            <div className="grid-2">
              {SERVICES.map((service, idx) => (
                <div key={service.id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span className="tag">0{idx + 1}</span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>{service.title}</h3>
                  <p style={{ color: 'var(--ink-muted)', fontSize: '0.94rem', marginBottom: '1.1rem' }}>
                    {service.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {service.deliverables.map((item) => (
                      <span key={item} className="tech-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="editorial-section">
          <div className="vertical-rail">
            <span className="vertical-label">PROJECTS</span>
          </div>
          <div className="section-body">
            <div style={{ marginBottom: '1.75rem' }}>
              <span className="tag" style={{ marginBottom: '0.6rem' }}>Selected Work</span>
              <h2 style={{ fontSize: '2.1rem' }}>Deployed Projects</h2>
            </div>

            <div className="pill-group">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`pill-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid-3">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="card"
                  style={{ padding: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer' }}
                  onClick={() => setSelectedProject(project)}
                >
                  <div>
                    <img
                      src={PROJECT_IMAGES[project.id]}
                      alt={project.title}
                      className="project-img"
                    />
                    <div style={{ padding: '1.35rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <span className="tag">{project.badge}</span>
                        <ExternalLink size={15} color="var(--ink-muted)" />
                      </div>
                      <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{project.title}</h3>
                      <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                        {project.summary}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {project.tech.slice(0, 4).map((t) => (
                          <span key={t} className="tech-pill">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{ display: 'flex', gap: '0.6rem', padding: '0.9rem 1.35rem', borderTop: '1px solid var(--border-soft)', background: 'var(--bg)' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={project.repoUrl || PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                      style={{ padding: '0.4rem 0.85rem', fontSize: '0.78rem' }}
                    >
                      <Github size={14} /> GitHub
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary"
                        style={{ padding: '0.4rem 0.85rem', fontSize: '0.78rem' }}
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Credentials Section */}
        <section id="background" className="editorial-section">
          <div className="vertical-rail">
            <span className="vertical-label">CREDENTIALS</span>
          </div>
          <div className="section-body">
            <div style={{ marginBottom: '1.75rem' }}>
              <span className="tag" style={{ marginBottom: '0.6rem' }}>Background</span>
              <h2 style={{ fontSize: '2.1rem' }}>Experience, Education &amp; Leadership</h2>
            </div>

            <div className="pill-group">
              {[
                { id: 'Experience', icon: Briefcase },
                { id: 'Education', icon: GraduationCap },
                { id: 'Leadership', icon: Users },
                { id: 'Skills & Certs', icon: Award },
              ].map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  className={`pill-btn ${activeTab === id ? 'active' : ''}`}
                  onClick={() => setActiveTab(id)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                >
                  <Icon size={14} /> {id}
                </button>
              ))}
            </div>

            {activeTab === 'Experience' && (
              <div className="grid-2">
                {EXPERIENCE.map((exp) => (
                  <div key={exp.role} className="card">
                    <span className="tag" style={{ marginBottom: '0.75rem' }}>{exp.period}</span>
                    <h3 style={{ fontSize: '1.2rem' }}>{exp.role}</h3>
                    <p style={{ fontWeight: 600, marginBottom: '0.85rem', color: 'var(--ink-muted)' }}>{exp.org}</p>
                    <ul style={{ paddingLeft: '1.2rem', color: 'var(--ink-muted)', display: 'grid', gap: '0.45rem' }}>
                      {exp.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Education' && (
              <div className="grid-2">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="card">
                    <span className="tag" style={{ marginBottom: '0.75rem' }}>{edu.period}</span>
                    <h3 style={{ fontSize: '1.15rem' }}>{edu.degree}</h3>
                    <p style={{ fontWeight: 600, margin: '0.25rem 0 0.65rem', color: 'var(--ink-muted)' }}>{edu.school}</p>
                    <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}>{edu.highlight}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Leadership' && (
              <div className="grid-2">
                {LEADERSHIP.map((item) => (
                  <div key={item.org} className="card">
                    <span className="tag" style={{ marginBottom: '0.75rem' }}>{item.period}</span>
                    <h3 style={{ fontSize: '1.12rem' }}>{item.role}</h3>
                    <p style={{ fontWeight: 600, margin: '0.25rem 0 0.65rem', color: 'var(--ink-muted)' }}>{item.org}</p>
                    <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}>{item.highlight}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Skills & Certs' && (
              <div className="grid-2">
                <div className="card">
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Technical Stack</h3>
                  <div style={{ display: 'grid', gap: '0.9rem' }}>
                    {Object.entries(SKILLS).map(([group, items]) => (
                      <div key={group}>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                          {group}
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                          {items.map((s) => (
                            <span key={s} className="tech-pill">{s}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card">
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Certifications &amp; Honors</h3>
                  <ul style={{ paddingLeft: '1.2rem', color: 'var(--ink-muted)', display: 'grid', gap: '0.6rem' }}>
                    {CERTIFICATIONS.map((cert) => (
                      <li key={cert}>{cert}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="editorial-section">
          <div className="vertical-rail">
            <span className="vertical-label">CONTACT</span>
          </div>
          <div className="section-body">
            <div style={{ marginBottom: '2rem' }}>
              <span className="tag" style={{ marginBottom: '0.6rem' }}>Let&apos;s Work Together</span>
              <h2 style={{ fontSize: '2.1rem' }}>Start a Freelance Project</h2>
            </div>

            <div className="grid-2">
              <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Direct Contact</h3>
                  <p style={{ color: 'var(--ink-muted)', fontSize: '0.94rem', marginBottom: '1.25rem' }}>
                    Based in {PROFILE.location}. Available for freelance websites, SEO &amp; rate
                    limiting, automated testing, and AI workflows.
                  </p>
                  <button
                    className="btn btn-secondary"
                    style={{ justifyContent: 'space-between', width: '100%' }}
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
                      <Mail size={15} /> {PROFILE.email}
                    </span>
                    {copied === 'email' ? <Check size={15} /> : <Copy size={14} />}
                  </button>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
                    <Github size={15} /> GitHub
                  </a>
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary">
                    <Linkedin size={15} /> LinkedIn
                  </a>
                </div>
              </div>

              <form className="card" onSubmit={handleInquirySubmit} style={{ display: 'grid', gap: '0.9rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
                  <input
                    className="input"
                    type="text"
                    placeholder="Your Name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                  <input
                    className="input"
                    type="email"
                    placeholder="Your Email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
                  <select
                    className="select"
                    value={formState.service}
                    onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  <select
                    className="select"
                    value={formState.budget}
                    onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                  >
                    <option value="< $500">&lt; $500 (Quick Task)</option>
                    <option value="$500 – $1,500">$500 – $1,500</option>
                    <option value="$1,500 – $5,000">$1,500 – $5,000</option>
                    <option value="$5,000+">$5,000+ (Full Product)</option>
                  </select>
                </div>

                <textarea
                  className="textarea"
                  rows={4}
                  placeholder="Tell me about your project, timeline, and goals..."
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  {submitted ? 'Opening Email Client...' : 'Send Project Inquiry'}
                  <ArrowRight size={15} />
                </button>
              </form>
            </div>
          </div>
        </section>

        <footer className="footer">
          © {new Date().getFullYear()} {PROFILE.name} — Portfolio
        </footer>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="tag">{selectedProject.badge}</span>
              <button onClick={() => setSelectedProject(null)} aria-label="Close modal">
                <X size={20} />
              </button>
            </div>

            <h2 style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>{selectedProject.title}</h2>
            <p style={{ color: 'var(--ink-muted)', marginBottom: '1.25rem' }}>{selectedProject.summary}</p>

            <div style={{ display: 'grid', gap: '0.9rem', marginBottom: '1.5rem' }}>
              <div>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Problem</h4>
                <p style={{ fontSize: '0.93rem', color: 'var(--ink-muted)' }}>{selectedProject.problem}</p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Solution</h4>
                <p style={{ fontSize: '0.93rem', color: 'var(--ink-muted)' }}>{selectedProject.solution}</p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Impact</h4>
                <p style={{ fontSize: '0.93rem', color: 'var(--ink-muted)' }}>{selectedProject.impact}</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
              {selectedProject.tech.map((t) => (
                <span key={t} className="tech-pill">{t}</span>
              ))}
            </div>

            <a
              href="#contact"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => setSelectedProject(null)}
            >
              Build Something Similar <ArrowRight size={15} />
            </a>
          </div>
        </div>
      )}
    </>
  );
}

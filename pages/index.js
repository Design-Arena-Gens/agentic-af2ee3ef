import { useState, useEffect } from 'react'
import Head from 'next/head'

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <>
      <Head>
        <title>Future Profile | Digital Identity</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="container">
        {/* Animated Background */}
        <div className="bg-grid"></div>
        <div className="bg-gradient"></div>

        {/* Navigation */}
        <nav className={`nav ${mounted ? 'nav-visible' : ''}`}>
          <div className="nav-logo">
            <span className="logo-bracket">{'<'}</span>
            <span className="logo-text">PROFILE</span>
            <span className="logo-bracket">{'/>'}</span>
          </div>
          <div className="nav-links">
            <button
              className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
              onClick={() => setActiveSection('home')}
            >
              Home
            </button>
            <button
              className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
              onClick={() => setActiveSection('about')}
            >
              About
            </button>
            <button
              className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}
              onClick={() => setActiveSection('skills')}
            >
              Skills
            </button>
            <button
              className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
              onClick={() => setActiveSection('contact')}
            >
              Contact
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="main">
          {/* Hero Section */}
          <section className={`section ${activeSection === 'home' ? 'section-active' : ''} ${mounted ? 'fade-in' : ''}`}>
            <div className="hero">
              <div className="glitch-container">
                <h1 className="hero-title glitch" data-text="WELCOME">WELCOME</h1>
              </div>
              <div className="hero-subtitle">
                <span className="typing-text">Digital Creator // Innovator // Visionary</span>
              </div>
              <p className="hero-description">
                Exploring the intersection of technology and creativity
              </p>
              <div className="cta-buttons">
                <button
                  className="btn btn-primary"
                  onClick={() => setActiveSection('about')}
                >
                  <span>Explore Profile</span>
                  <div className="btn-glow"></div>
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setActiveSection('contact')}
                >
                  <span>Get in Touch</span>
                </button>
              </div>
            </div>
          </section>

          {/* About Section */}
          <section className={`section ${activeSection === 'about' ? 'section-active' : ''}`}>
            <div className="content-container">
              <h2 className="section-title">
                <span className="title-bracket">{'['}</span>
                About Me
                <span className="title-bracket">{']'}</span>
              </h2>
              <div className="about-grid">
                <div className="about-card">
                  <div className="card-icon">🚀</div>
                  <h3>Mission</h3>
                  <p>Pushing boundaries and creating innovative solutions that shape the future of digital experiences.</p>
                </div>
                <div className="about-card">
                  <div className="card-icon">💡</div>
                  <h3>Vision</h3>
                  <p>Building a world where technology and human creativity merge seamlessly to solve complex challenges.</p>
                </div>
                <div className="about-card">
                  <div className="card-icon">⚡</div>
                  <h3>Values</h3>
                  <p>Innovation, excellence, and continuous learning drive everything I do in the digital realm.</p>
                </div>
              </div>
              <div className="bio-section">
                <div className="terminal">
                  <div className="terminal-header">
                    <span className="terminal-dot red"></span>
                    <span className="terminal-dot yellow"></span>
                    <span className="terminal-dot green"></span>
                    <span className="terminal-title">bio.txt</span>
                  </div>
                  <div className="terminal-body">
                    <p><span className="terminal-prompt">$</span> cat profile.bio</p>
                    <p className="terminal-output">
                      I'm a passionate creator who thrives at the cutting edge of technology.
                      With a deep love for innovation and design, I craft digital experiences
                      that are not only functional but also inspiring. My journey spans across
                      various domains, always seeking new challenges and opportunities to grow.
                    </p>
                    <p className="terminal-cursor">▊</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section className={`section ${activeSection === 'skills' ? 'section-active' : ''}`}>
            <div className="content-container">
              <h2 className="section-title">
                <span className="title-bracket">{'['}</span>
                Core Skills
                <span className="title-bracket">{']'}</span>
              </h2>
              <div className="skills-grid">
                {[
                  { name: 'Development', level: 95, color: '#00ff88' },
                  { name: 'Design', level: 88, color: '#0088ff' },
                  { name: 'Strategy', level: 92, color: '#ff0088' },
                  { name: 'Innovation', level: 97, color: '#ffaa00' },
                  { name: 'Leadership', level: 85, color: '#aa00ff' },
                  { name: 'Communication', level: 90, color: '#00ffff' }
                ].map((skill, index) => (
                  <div key={index} className="skill-item" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-progress"
                        style={{
                          width: activeSection === 'skills' ? `${skill.level}%` : '0%',
                          background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
                          boxShadow: `0 0 20px ${skill.color}66`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className={`section ${activeSection === 'contact' ? 'section-active' : ''}`}>
            <div className="content-container">
              <h2 className="section-title">
                <span className="title-bracket">{'['}</span>
                Connect
                <span className="title-bracket">{']'}</span>
              </h2>
              <div className="contact-content">
                <p className="contact-intro">
                  Let's build something amazing together. Reach out through any of these channels:
                </p>
                <div className="contact-grid">
                  <a href="mailto:hello@example.com" className="contact-card">
                    <div className="contact-icon">📧</div>
                    <h3>Email</h3>
                    <p>hello@example.com</p>
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="contact-card">
                    <div className="contact-icon">🐦</div>
                    <h3>Twitter</h3>
                    <p>@yourhandle</p>
                  </a>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-card">
                    <div className="contact-icon">💻</div>
                    <h3>GitHub</h3>
                    <p>github.com/you</p>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-card">
                    <div className="contact-icon">💼</div>
                    <h3>LinkedIn</h3>
                    <p>linkedin.com/in/you</p>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>© 2025 | Designed with future aesthetics</p>
        </footer>
      </div>
    </>
  )
}

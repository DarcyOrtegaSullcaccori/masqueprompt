
import { useState, useEffect } from 'react'
import './App.css'

// ── Icons ────────────────────────────────────────────────────────────────────
const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L2.25 2.25h6.822l4.078 5.392 5.094-5.392Zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)
const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
)
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="2" y="2" width="20" height="20" rx="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)
const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
)
const YouTubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
  </svg>
)
const PlayIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M7 5.5L13 9L7 12.5V5.5Z" fill="currentColor"/>
  </svg>
)

// ── Data ─────────────────────────────────────────────────────────────────────
const MODULES = [
  {
    title: 'Redes Neuronales',
    desc: 'Cómo el cerebro artificial aprende: neuronas, capas, pesos y cómo una red reconoce imágenes o texto.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="5" fill="white" fillOpacity="0.9"/>
        <circle cx="10" cy="16" r="4" fill="white" fillOpacity="0.7"/>
        <circle cx="38" cy="16" r="4" fill="white" fillOpacity="0.7"/>
        <circle cx="10" cy="32" r="4" fill="white" fillOpacity="0.7"/>
        <circle cx="38" cy="32" r="4" fill="white" fillOpacity="0.7"/>
        <line x1="14" y1="18" x2="20" y2="22" stroke="white" strokeOpacity="0.6" strokeWidth="1.5"/>
        <line x1="34" y1="18" x2="28" y2="22" stroke="white" strokeOpacity="0.6" strokeWidth="1.5"/>
        <line x1="14" y1="30" x2="20" y2="26" stroke="white" strokeOpacity="0.6" strokeWidth="1.5"/>
        <line x1="34" y1="30" x2="28" y2="26" stroke="white" strokeOpacity="0.6" strokeWidth="1.5"/>
      </svg>
    )
  },
  {
    title: 'Datos & Entrenamiento',
    desc: 'Qué son los datos de entrenamiento, cómo un modelo aprende de ejemplos y por qué la calidad del dato importa.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="6" y="10" width="36" height="28" rx="3" stroke="white" strokeOpacity="0.9" strokeWidth="2.5"/>
        <line x1="6" y1="18" x2="42" y2="18" stroke="white" strokeOpacity="0.7" strokeWidth="2"/>
        <rect x="12" y="24" width="8" height="5" rx="1" fill="white" fillOpacity="0.7"/>
        <rect x="24" y="24" width="12" height="5" rx="1" fill="white" fillOpacity="0.4"/>
        <rect x="12" y="31" width="20" height="3" rx="1" fill="white" fillOpacity="0.3"/>
      </svg>
    )
  },
  {
    title: 'Algoritmos de Aprendizaje',
    desc: 'Regresión, clasificación, clustering: cómo la máquina encuentra patrones y toma decisiones por sí sola.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <polyline points="6,34 16,20 24,27 32,14 42,22" stroke="white" strokeOpacity="0.9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="16" cy="20" r="3" fill="white" fillOpacity="0.7"/>
        <circle cx="24" cy="27" r="3" fill="white" fillOpacity="0.7"/>
        <circle cx="32" cy="14" r="3" fill="white" fillOpacity="0.7"/>
      </svg>
    )
  },
  {
    title: 'Visión por Computadora',
    desc: 'Cómo una máquina "ve" el mundo: píxeles, convoluciones y detección de objetos explicados con ejemplos.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="8" y="8" width="32" height="32" rx="4" stroke="white" strokeOpacity="0.9" strokeWidth="2.5"/>
        <circle cx="19" cy="20" r="4" stroke="white" strokeOpacity="0.8" strokeWidth="2"/>
        <path d="M14 35c0-4 10-4 10 0" stroke="white" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round"/>
        <line x1="30" y1="18" x2="36" y2="18" stroke="white" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round"/>
        <line x1="30" y1="24" x2="36" y2="24" stroke="white" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: 'Procesamiento del Lenguaje',
    desc: 'Cómo los modelos entienden el texto: tokens, embeddings y transformers en términos que cualquier niño comprende.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M8 16c0-4.4 3.6-8 8-8h16c4.4 0 8 3.6 8 8v10c0 4.4-3.6 8-8 8H28l-8 8v-8h-4c-4.4 0-8-3.6-8-8V16z" stroke="white" strokeOpacity="0.9" strokeWidth="2.5"/>
        <line x1="16" y1="22" x2="32" y2="22" stroke="white" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round"/>
        <line x1="16" y1="28" x2="26" y2="28" stroke="white" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: 'Ética en la IA',
    desc: 'Sesgos, privacidad y responsabilidad: por qué importa cómo diseñamos la IA y qué rol tiene la sociedad.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M24 6L28 18H41L31 26L35 38L24 30L13 38L17 26L7 18H20L24 6Z" stroke="white" strokeOpacity="0.9" strokeWidth="2.5" strokeLinejoin="round"/>
      </svg>
    )
  },
]

const PROJECTS = [
  {
    title: 'Taller: Redes Neuronales',
    desc: 'Sesión interactiva donde los niños construyen su primera red neuronal con bloques visuales, sin código.',
    img: '/images/hero-developer.png',
  },
  {
    title: 'Laboratorio de Datos',
    desc: 'Los jóvenes aprenden qué son los datos, cómo se etiquetan y por qué son el combustible de la IA.',
    img: '/images/about-developer.png',
  },
  {
    title: 'Club masqueprompt',
    desc: 'Espacio donde los participantes comparten lo que aprendieron, debaten y se hacen preguntas sobre IA.',
    img: '/images/logo.png',
  },
]

const TEAM = [
  { name: 'Liliana Paredes Mendivil', role: 'Miembro fundadora' },
  { name: 'Giordano Daniel Medrano Cangalay', role: 'Miembro fundador' },
  { name: 'Darcy Ortega Sullcaccori', role: 'Miembro fundadora' },
  { name: 'Sebastián Huaypar', role: 'Miembro fundador' },
]

// ── Component ─────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navStyle = {
    background: scrolled ? 'rgba(5,5,5,0.97)' : 'rgba(10,10,10,0.82)',
    borderBottom: scrolled ? '1px solid rgba(134,117,181,0.18)' : '1px solid rgba(255,255,255,0.06)',
  }

  return (
    <div className="page">
      <div className="bg-fixed" />
      <div className="bg-overlay" />

      {/* NAVBAR */}
      <nav className="navbar" style={navStyle}>
        <div className="container navbar-inner">
          <a href="#inicio" className="logo">
            <img src="/images/logo.png" alt="masqueprompt" className="logo-img" />
          </a>
          <div className="nav-links">
            <a href="#inicio" className="nav-link">Inicio</a>
            <a href="#aprendemos" className="nav-link">¿Qué aprenden?</a>
            <a href="#proyectos" className="nav-link">Proyectos</a>
            <a href="#nosotros" className="nav-link">Nosotros</a>
          </div>
          <a href="#nosotros" className="btn-cta">Únete</a>
        </div>
      </nav>

      {/* HERO */}
      <section id="inicio" className="hero">
        <div className="hero-inner">
          <div className="hero-text fade-up">
            <div className="badge">
              <span className="badge-dot" />
              <span>Organización de Tecnología &amp; IA</span>
            </div>
            <h1 className="display-font hero-title-1">más que</h1>
            <h1 className="display-font hero-title-2">PROMPT</h1>
            <p className="hero-subtitle">
              Enseñamos a niños y jóvenes cómo funciona la inteligencia artificial por dentro: redes neuronales, datos, algoritmos y el pensamiento computacional que mueve el mundo.
            </p>
            <div className="hero-ctas">
              <a href="#nosotros" className="btn-primary">Únete</a>
              <a href="#aprendemos" className="btn-outline">
                <PlayIcon />¿Qué aprenden?
              </a>
            </div>
          </div>
          <div className="hero-logo float-y">
            <img src="/images/logo.png" alt="masqueprompt" className="hero-logo-img" />
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        <div className="container stats-grid">
          {[
            { value: '6', label: 'Módulos de aprendizaje' },
            { value: '100%', label: 'Gratuito y accesible' },
            { value: 'Perú', label: 'País de origen' },
            { value: '4', label: 'Miembros fundadores' },
          ].map((s, i) => (
            <div key={i} className={`stat-item${i < 3 ? ' stat-border' : ''}`}>
              <div className="stat-value display-font">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* MÓDULOS */}
      <section id="aprendemos" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="display-font section-title">¿Qué aprenden los <span className="accent">niños?</span></h2>
            <p className="section-sub">No cómo usar la IA, sino cómo funciona por dentro. Conceptos reales, explicados de forma visual y accesible.</p>
          </div>
          <div className="modules-grid">
            {MODULES.map((m, i) => (
              <div key={i} className="mod-card">
                {m.icon}
                <div>
                  <h3 className="mod-title">{m.title}</h3>
                  <p className="mod-desc">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="nosotros" className="section section-dark">
        <div className="container about-inner">
          <div className="float-y-slow about-img-wrap">
            <img src="/images/hero-developer.png" alt="Ilustración" className="about-img" />
          </div>
          <div className="about-text">
            <span className="eyebrow">Sobre nosotros</span>
            <h2 className="display-font section-title">Somos más que<br />una <span className="accent">organización</span></h2>
            <p className="body-text">
              masqueprompt es una organización reciente con una misión concreta: acercar a niños y jóvenes al mundo de la inteligencia artificial, no como usuarios, sino como personas que entienden cómo funciona por dentro.
            </p>
            <p className="body-text">
              Creemos que entender la IA desde sus fundamentos —matemáticas, datos, algoritmos— es una habilidad del futuro que todo joven merece tener, sin importar su origen.
            </p>
            <div className="about-pills">
              {['Educación gratuita','Enfoque en fundamentos','Inclusivo','Sin fines de lucro'].map(t => (
                <div key={t} className="about-pill"><span className="pill-dot" />{t}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROYECTOS */}
      <section id="proyectos" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Portafolio</span>
            <h2 className="display-font section-title">Proyectos <span className="accent">destacados</span></h2>
          </div>
          <div className="grid-3">
            {PROJECTS.map((p, i) => (
              <div key={i} className="proj-card">
                <div className="proj-thumb">
                  <img src={p.img} alt={p.title} className="proj-img" />
                </div>
                <div className="proj-body">
                  <h3 className="display-font proj-title">{p.title}</h3>
                  <p className="proj-desc">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EQUIPO */}
      <section id="equipo" className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Quiénes somos</span>
            <h2 className="display-font section-title">Nuestro <span className="accent">equipo</span></h2>
          </div>
          <div className="grid-4">
            {TEAM.map((m, i) => (
              <div key={i} className="team-member">
                <div className="team-photo">
                  <span className="team-initial">{m.name.charAt(0)}</span>
                  <p className="team-photo-hint">Añade tu foto aquí</p>
                </div>
                <div className="team-socials">
                  <a href="#" className="social-link"><TwitterIcon /></a>
                  <a href="#" className="social-link"><LinkedInIcon /></a>
                  <a href="#" className="social-link"><InstagramIcon /></a>
                </div>
                <h3 className="team-name">{m.name}</h3>
                <span className="team-role">{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="logo" style={{marginBottom:'18px'}}>
              <img src="/images/logo.png" alt="masqueprompt" className="footer-logo-img" />
              <span className="display-font footer-brand-name">masqueprompt</span>
            </div>
            <p className="footer-desc">Organización dedicada a enseñar a niños y jóvenes cómo funciona la inteligencia artificial por dentro.</p>
            <div className="footer-socials">
              <a href="#" className="social-link social-btn"><TwitterIcon /></a>
              <a href="#" className="social-link social-btn"><GitHubIcon /></a>
              <a href="#" className="social-link social-btn"><YouTubeIcon /></a>
            </div>
          </div>
          <div>
            <div className="footer-col-title">Organización</div>
            <div className="footer-links">
              <a href="#nosotros" className="footer-link">Nosotros</a>
              <a href="#aprendemos" className="footer-link">¿Qué aprenden?</a>
              <a href="#proyectos" className="footer-link">Proyectos</a>
            </div>
          </div>
          <div>
            <div className="footer-col-title">Comunidad</div>
            <div className="footer-links">
              <a href="#" className="footer-link">Discord</a>
              <a href="#" className="footer-link">GitHub</a>
              <a href="#" className="footer-link">YouTube</a>
              <a href="#" className="footer-link">Twitter / X</a>
            </div>
          </div>
          <div>
            <div className="footer-col-title">Recursos</div>
            <div className="footer-links">
              <a href="#" className="footer-link">Documentación</a>
              <a href="#" className="footer-link">FAQ</a>
              <a href="#inicio" className="footer-link">Inicio</a>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 masqueprompt. Todos los derechos reservados.</span>
          <span>Hecho con pasión en Latinoamérica</span>
        </div>
      </footer>
    </div>
  )
}

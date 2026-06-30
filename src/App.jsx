
import { useState, useEffect, useRef } from 'react'
import './App.css'

// ── EyeFollower Component ────────────────────────────────────────────────────
// 🔴🔵 DEBUG: Los círculos de colores muestran dónde están los overlays.
//    Ajusta top/left/size hasta que queden centrados en cada ojo.
//    Cuando esté bien → pon debug: false en ambos.
const EYES = [
  { top: '39.7%', left: '29.5%', size: '6.3%', debug: false },  // ojo izquierdo
  { top: '36%', left: '41.7%', size: '6.1%', debug: false },  // ojo derecho
]

function EyeFollower({ src, alt, className }) {
  const containerRef = useRef(null)
  const overlayRefs = useRef([])
  const pupilRefs = useRef([])

  useEffect(() => {
    const handleMouseMove = (e) => {
      overlayRefs.current.forEach((overlay, i) => {
        if (!overlay) return
        const rect = overlay.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const angle = Math.atan2(e.clientY - cy, e.clientX - cx)
        const maxDist = 4
        const dx = Math.cos(angle) * maxDist
        const dy = Math.sin(angle) * maxDist
        const pupil = pupilRefs.current[i]
        if (pupil) {
          pupil.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`
        }
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div ref={containerRef} style={{ position: 'relative', display: 'inline-block' }}>
      <img src={src} alt={alt} className={className} />
      {EYES.map((eye, i) => (
        <div
          key={i}
          ref={el => overlayRefs.current[i] = el}
          style={{
            position: 'absolute',
            top: eye.top,
            left: eye.left,
            width: eye.size,
            paddingBottom: eye.size,
            height: 0,
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            overflow: 'hidden',
            background: eye.debug
              ? (i === 0 ? 'rgba(255,0,0,0.45)' : 'rgba(0,100,255,0.45)')
              : 'transparent',
          }}
        >
          {/* pupil */}
          <div
            ref={el => pupilRefs.current[i] = el}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '72%',
              height: '72%',
              background: '#1a1a1a',
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              transition: 'transform 0.02s linear',
            }}
          >
            {/* shine / highlight */}
            <div style={{
              position: 'absolute',
              top: '18%',
              left: '18%',
              width: '28%',
              height: '28%',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '50%',
            }} />
          </div>
        </div>
      ))}
    </div>
  )
}

// ── Keyboard sound via Web Audio API ─────────────────────────────────────────
function playKeyClick() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.06, ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 4) * 0.35
    }
    const src = ctx.createBufferSource()
    const gain = ctx.createGain()
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 2200
    filter.Q.value = 0.8
    src.buffer = buf
    src.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    gain.gain.setValueAtTime(1, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06)
    src.start()
    src.stop(ctx.currentTime + 0.06)
    src.onended = () => ctx.close()
  } catch (_) { }
}

// ── TypeWriter Component ──────────────────────────────────────────────────────
function TypeWriter({ text, className, speed = 120, startDelay = 800 }) {
  const [displayed, setDisplayed] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const [done, setDone] = useState(false)
  const indexRef = useRef(0)
  const startedRef = useRef(false)

  useEffect(() => {
    const delayTimer = setTimeout(() => {
      startedRef.current = true
      const type = () => {
        if (indexRef.current < text.length) {
          const nextChar = text[indexRef.current]
          setDisplayed(text.slice(0, indexRef.current + 1))
          playKeyClick()
          indexRef.current += 1
          const jitter = speed + (Math.random() - 0.5) * 40
          setTimeout(type, jitter)
        } else {
          setDone(true)
        }
      }
      type()
    }, startDelay)
    return () => clearTimeout(delayTimer)
  }, [text, speed, startDelay])

  // Blink cursor
  useEffect(() => {
    if (done) return
    const id = setInterval(() => setShowCursor(v => !v), 530)
    return () => clearInterval(id)
  }, [done])

  return (
    <h1 className={className}>
      {displayed}
      <span className={`typing-cursor${done ? ' cursor-done' : ''}`}
        style={{ opacity: done ? 0 : showCursor ? 1 : 0 }}>|</span>
    </h1>
  )
}

// ── Icons ────────────────────────────────────────────────────────────────────
const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L2.25 2.25h6.822l4.078 5.392 5.094-5.392Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)
const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
  </svg>
)
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)
const TikTokIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.5 2h-3v13.2a2.4 2.4 0 1 1-2.4-2.4c.2 0 .4 0 .6.1V9.8a5.7 5.7 0 0 0-.6 0 5.4 5.4 0 1 0 5.4 5.4V8.3a6.6 6.6 0 0 0 4 1.4V6.6a3.6 3.6 0 0 1-3.6-3.6V2z" />
  </svg>
)
const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)
const YouTubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
  </svg>
)
const PlayIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.4" />
    <path d="M7 5.5L13 9L7 12.5V5.5Z" fill="currentColor" />
  </svg>
)

// ── Data ─────────────────────────────────────────────────────────────────────
const MODULES = [
  {
    title: 'Redes Neuronales',
    desc: 'Cómo el cerebro artificial aprende: neuronas, capas, pesos y cómo una red reconoce imágenes o texto.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="5" fill="white" fillOpacity="0.9" />
        <circle cx="10" cy="16" r="4" fill="white" fillOpacity="0.7" />
        <circle cx="38" cy="16" r="4" fill="white" fillOpacity="0.7" />
        <circle cx="10" cy="32" r="4" fill="white" fillOpacity="0.7" />
        <circle cx="38" cy="32" r="4" fill="white" fillOpacity="0.7" />
        <line x1="14" y1="18" x2="20" y2="22" stroke="white" strokeOpacity="0.6" strokeWidth="1.5" />
        <line x1="34" y1="18" x2="28" y2="22" stroke="white" strokeOpacity="0.6" strokeWidth="1.5" />
        <line x1="14" y1="30" x2="20" y2="26" stroke="white" strokeOpacity="0.6" strokeWidth="1.5" />
        <line x1="34" y1="30" x2="28" y2="26" stroke="white" strokeOpacity="0.6" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    title: 'Datos & Entrenamiento',
    desc: 'Qué son los datos de entrenamiento, cómo un modelo aprende de ejemplos y por qué la calidad del dato importa.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="6" y="10" width="36" height="28" rx="3" stroke="white" strokeOpacity="0.9" strokeWidth="2.5" />
        <line x1="6" y1="18" x2="42" y2="18" stroke="white" strokeOpacity="0.7" strokeWidth="2" />
        <rect x="12" y="24" width="8" height="5" rx="1" fill="white" fillOpacity="0.7" />
        <rect x="24" y="24" width="12" height="5" rx="1" fill="white" fillOpacity="0.4" />
        <rect x="12" y="31" width="20" height="3" rx="1" fill="white" fillOpacity="0.3" />
      </svg>
    )
  },
  {
    title: 'Algoritmos de Aprendizaje',
    desc: 'Regresión, clasificación, clustering: cómo la máquina encuentra patrones y toma decisiones por sí sola.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <polyline points="6,34 16,20 24,27 32,14 42,22" stroke="white" strokeOpacity="0.9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="20" r="3" fill="white" fillOpacity="0.7" />
        <circle cx="24" cy="27" r="3" fill="white" fillOpacity="0.7" />
        <circle cx="32" cy="14" r="3" fill="white" fillOpacity="0.7" />
      </svg>
    )
  },
  {
    title: 'Visión por Computadora',
    desc: 'Cómo una máquina "ve" el mundo: píxeles, convoluciones y detección de objetos explicados con ejemplos.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="8" y="8" width="32" height="32" rx="4" stroke="white" strokeOpacity="0.9" strokeWidth="2.5" />
        <circle cx="19" cy="20" r="4" stroke="white" strokeOpacity="0.8" strokeWidth="2" />
        <path d="M14 35c0-4 10-4 10 0" stroke="white" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
        <line x1="30" y1="18" x2="36" y2="18" stroke="white" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
        <line x1="30" y1="24" x2="36" y2="24" stroke="white" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  },
  {
    title: 'Procesamiento del Lenguaje',
    desc: 'Cómo los modelos entienden el texto: tokens, embeddings y transformers en términos que cualquier niño comprende.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M8 16c0-4.4 3.6-8 8-8h16c4.4 0 8 3.6 8 8v10c0 4.4-3.6 8-8 8H28l-8 8v-8h-4c-4.4 0-8-3.6-8-8V16z" stroke="white" strokeOpacity="0.9" strokeWidth="2.5" />
        <line x1="16" y1="22" x2="32" y2="22" stroke="white" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
        <line x1="16" y1="28" x2="26" y2="28" stroke="white" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  },
  {
    title: 'Ética en la IA',
    desc: 'Sesgos, privacidad y responsabilidad: por qué importa cómo diseñamos la IA y qué rol tiene la sociedad.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M24 6L28 18H41L31 26L35 38L24 30L13 38L17 26L7 18H20L24 6Z" stroke="white" strokeOpacity="0.9" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    )
  },
]

const PROJECTS = [
  {
    title: 'Taller: Redes Neuronales',
    desc: 'Sesión interactiva donde los niños construyen su primera red neuronal con bloques visuales, sin código.',
    img: '/images/aprendizaje-profundo.png',
  },
  {
    title: 'Laboratorio de Datos',
    desc: 'Los jóvenes aprenden qué son los datos, cómo se etiquetan y por qué son el combustible de la IA.',
    img: '/images/data-science.png',
  },
  {
    title: 'Club masqueprompt',
    desc: 'Espacio donde los participantes comparten lo que aprendieron, debaten y se hacen preguntas sobre IA.',
    img: '/images/logo.png',
  },
]

const TEAM = [
  { name: 'Liliana Paredes Mendivil', role: 'Miembro fundadora', img: '/images/team/liliana.jpeg', linkedin: 'https://www.linkedin.com/in/liliana-paredes-me06/', instagram: 'https://www.instagram.com/naailly.m/' },
  { name: 'Giordano Daniel Medrano Cangalay', role: 'Miembro fundador', img: '/images/team/giordano.png', linkedin: 'https://www.linkedin.com/in/giordano-daniel-medrano-cangalaya-34a1623a3/', instagram: 'https://instagram.com/giordanomedranoc/' },
  { name: 'Darcy Ortega Sullcaccori', role: 'Miembro fundador', img: '/images/team/darcy.jpeg', linkedin: 'https://www.linkedin.com/in/ortega-sullcaccori-darcy-64b1813a3/', instagram: 'https://www.instagram.com/ortega.darcy/' },
  { name: 'Sebastián Huaypar Acurio', role: 'Miembro fundador', img: '/images/team/huaypar.png', linkedin: 'https://www.linkedin.com/in/sebashuaypar/', instagram: 'https://www.instagram.com/sebas_huaypar/' },
  { name: 'Sebastian Ninasivincha Ore', role: 'Miembro fundador', img: '/images/team/ninasivincha.jpeg', linkedin: 'https://www.linkedin.com/in/sergio-sebastian-ninasivincha-ore-60421023b/', instagram: 'https://www.instagram.com/sebastianninasivincha/' },
]

// ── Component ─────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on link click
  const closeMenu = () => setMenuOpen(false)

  const navStyle = {
    background: scrolled ? 'rgba(5,5,5,0.97)' : 'rgba(10,10,10,0.82)',
    borderBottom: scrolled ? '1px solid rgba(136,113,195,0.18)' : '1px solid rgba(255,255,255,0.06)',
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
          <a href="#nosotros" className="btn-cta desktop-only">Únete</a>
          {/* Hamburger */}
          <button
            className={`nav-hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menú"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <a href="#inicio" className="nav-link" onClick={closeMenu}>Inicio</a>
        <a href="#aprendemos" className="nav-link" onClick={closeMenu}>¿Qué aprenden?</a>
        <a href="#proyectos" className="nav-link" onClick={closeMenu}>Proyectos</a>
        <a href="#nosotros" className="nav-link" onClick={closeMenu}>Nosotros</a>
        <a href="#nosotros" className="btn-cta" onClick={closeMenu}>Únete</a>
      </div>


      {/* HERO */}
      <section id="inicio" className="hero">
        <div className="hero-inner">
          <div className="hero-text fade-up">
            <h1 className="display-font hero-title-1">más que</h1>
            <TypeWriter
              text="PROMPT"
              className="display-font hero-title-2"
              speed={210}
              startDelay={900}
            />
            <p className="hero-subtitle">
              Enseñamos a niños y jóvenes cómo funciona la inteligencia artificial por dentro: redes neuronales, datos, algoritmos y el pensamiento computacional que mueve el mundo.
            </p>
          </div>
          <div className="hero-logo float-y">
            <EyeFollower src="/images/logo_ojos_blancos.png" alt="masqueprompt" className="hero-logo-img" />
          </div>
          <div className="hero-ctas-row">
            <a href="#nosotros" className="btn-primary">Únete</a>
            <a href="#aprendemos" className="btn-outline">
              <PlayIcon />¿Qué aprenden?
            </a>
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
            { value: '5', label: 'Miembros fundadores' },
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
              {['Educación gratuita', 'Enfoque en fundamentos', 'Inclusivo', 'Sin fines de lucro'].map(t => (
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
          <div className="grid-5">
            {TEAM.map((m, i) => (
              <div key={i} className="team-member">
                <div className="team-photo">
                  {m.img ? (
                    <img src={m.img} alt={m.name} className="team-photo-img" />
                  ) : (
                    <>
                      <span className="team-initial">{m.name.charAt(0)}</span>
                      <p className="team-photo-hint">Añade tu foto aquí</p>
                    </>
                  )}
                </div>
                <div className="team-socials">
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="social-link"><LinkedInIcon /></a>
                  <a href={m.instagram} target="_blank" rel="noopener noreferrer" className="social-link"><InstagramIcon /></a>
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
            <div className="logo" style={{ marginBottom: '18px' }}>
              <img src="/images/logo.png" alt="masqueprompt" className="footer-logo-img" />
              <span className="display-font footer-brand-name">masqueprompt</span>
            </div>
            <p className="footer-desc">Organización dedicada a enseñar a niños y jóvenes cómo funciona la inteligencia artificial por dentro.</p>
            <div className="footer-socials">
              <a href="https://www.tiktok.com/@masqueprompt" target="_blank" rel="noopener noreferrer" className="social-link social-btn"><TikTokIcon /></a>
              <a href="https://www.linkedin.com/company/masqueprompt/" target="_blank" rel="noopener noreferrer" className="social-link social-btn"><LinkedInIcon /></a>
              <a href="https://www.instagram.com/masqueprompt/" target="_blank" rel="noopener noreferrer" className="social-link social-btn"><InstagramIcon /></a>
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
              <a href="https://www.tiktok.com/@masqueprompt" target="_blank" rel="noopener noreferrer" className="footer-link">TikTok</a>
              <a href="https://www.linkedin.com/company/masqueprompt/" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
              <a href="https://www.instagram.com/masqueprompt/" target="_blank" rel="noopener noreferrer" className="footer-link">Instagram</a>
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

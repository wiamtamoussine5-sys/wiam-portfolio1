import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiArrowDown, FiMail, FiGithub, FiLinkedin, FiExternalLink } from 'react-icons/fi'
import { links, skills, projects, timeline } from '../data/data'
import useTyped from '../hooks/useTyped'

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.6 } }

function Title({ children, sub }) {
  return <div className="title"><h2>{children}</h2>{sub && <p className="mono">{sub}</p>}</div>
}

export function Hero() {
  const code = useTyped([
    'const wiam = {',
    '  role: "Étudiante Full Stack",',
    '  school: "ISTA Roches Noires",',
    '  stack: ["React", "PHP", "Laravel"],',
    '  openToWork: true,',
    '};',
  ], 30)
  const term = useTyped(['$ whoami', 'wiam-tamoussine', '$ cat objectif.txt', 'Stage en développement web'], 38)
  return (
    <section id="accueil" className="hero">
      <div className="hero-text">
        <span className="badge"><i /> Disponible pour un stage</span>
        <h1>HELLO, WORLD!</h1>
        <p className="lead">Bonjour, je suis Wiam.</p>
        <p className="role">Étudiante en Développement Digital Full Stack.</p>
        <p className="desc">Passionnée par le développement web, j’aime apprendre, expérimenter et transformer mes idées en applications digitales.</p>
        <div className="btns">
          <a className="btn primary" href="#projets">Découvrir mes projets <FiArrowDown /></a>
          <a className="btn" href={links.cv} download>Télécharger mon CV <FiDownload /></a>
        </div>
      </div>
      <div className="hero-art" aria-hidden>
        <motion.div className="win editor" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}>
          <div className="bar"><b /><b /><b /><span className="mono">wiam.js</span></div>
          <pre className="mono">{code}<span className="cursor sm" /></pre>
        </motion.div>
        <motion.div className="win term" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}>
          <div className="bar"><b /><b /><b /><span className="mono">terminal</span></div>
          <pre className="mono">{term}<span className="cursor sm" /></pre>
        </motion.div>
        {['</>', '{ }', '=>', '[ ]'].map((s, i) => (
          <motion.span key={s} className={`float f${i} mono`} animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 4 + i, delay: i * 0.4 }}>{s}</motion.span>
        ))}
      </div>
    </section>
  )
}

export function About() {
  const bio = useTyped(['$ cat about.md', '', 'Nom        : Wiam Tamoussine', 'Formation  : DEV Digital Web Full Stack', 'École      : ISTA Roches Noires, Casablanca', 'Période    : 2025 – 2027', 'Intérêts   : Web, UI/UX, nouvelles technologies'], 22)
  return (
    <section id="apropos" className="section about">
      <Title sub="// à propos">WHO IS BEHIND THE CODE?</Title>
      <div className="split">
        <motion.div className="portrait" {...reveal}>
          <img src="/images/wiam.png" alt="Portrait de Wiam Tamoussine" loading="lazy" />
        </motion.div>
        <motion.div {...reveal}>
          <p className="big">Je suis une étudiante en Développement Digital Full Stack à l’ISTA Roche Noir. J’aime découvrir de nouvelles technologies, apprendre à travers la pratique et créer des applications web modernes. Chaque projet représente une nouvelle occasion de progresser et de développer mes compétences.</p>
          <div className="win"><div className="bar"><b /><b /><b /><span className="mono">about.md</span></div><pre className="mono">{bio}<span className="cursor sm" /></pre></div>
        </motion.div>
      </div>
    </section>
  )
}

export function Toolkit() {
  const [f, setF] = useState('All')
  const cats = ['All', 'Frontend', 'Backend', 'Database', 'Tools']
  return (
    <section id="competences" className="section toolkit">
      <Title sub="// compétences techniques">MY DEVELOPER TOOLKIT<span className="cursor" /></Title>
      <div className="filters" role="tablist">
        {cats.map(c => <button key={c} role="tab" aria-selected={f === c} className={f === c ? 'on' : ''} onClick={() => setF(c)}>{c}</button>)}
      </div>
      <motion.div layout className="grid">
        {skills.filter(s => f === 'All' || s.cat === f).map(({ name, cat, Icon, color }) => (
          <motion.div layout key={name} className="skill" whileHover={{ y: -8, rotate: -1.5 }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <span className="cat mono">{cat}</span>
            <Icon className="logo-ic" style={{ color }} aria-hidden />
            <strong>{name}</strong>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export function Projects() {
  return (
    <section id="projets" className="section projects">
      <Title sub="// projets">MY PROJECTS</Title>
      <div className="plist">
        {projects.map((p, i) => <Project key={p.id} p={p} i={i} />)}
      </div>
      <p className="note mono">Plus de projets sur <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>.</p>
    </section>
  )
}

function Project({ p, i }) {
  const [ok, setOk] = useState(true)
  return (
    <motion.article className={`project ${i % 2 ? 'rev' : ''}`} {...reveal}>
      <motion.div className="win shot" whileHover={{ rotate: i % 2 ? 1 : -1, scale: 1.02 }}>
        <div className="bar"><b /><b /><b /><span className="mono url">{p.id}.app</span></div>
        {ok ? <img src={p.img} alt={`Capture de ${p.name}`} loading="lazy" onError={() => setOk(false)} />
          : <div className="shot-fallback mono">{p.name}<small>ajoutez {p.img.split('/').pop()} dans public/images</small></div>}
      </motion.div>
      <div className="pinfo">
        <h3>{p.name}{p.concept && <em> concept</em>}</h3>
        <p>{p.desc}</p>
        <ul>{p.tech.map(t => <li key={t} className="mono">{t}</li>)}</ul>
        <div className="btns">
          <a className="btn" href={p.github || links.github} target="_blank" rel="noreferrer"><FiGithub /> {p.github ? 'Code' : 'Profil GitHub'}</a>
          {p.demo && <a className="btn primary" href={p.demo} target="_blank" rel="noreferrer">Live demo <FiExternalLink /></a>}
        </div>
      </div>
    </motion.article>
  )
}

export function Journey() {
  return (
    <section id="parcours" className="section journey">
      <Title sub="// parcours">MY ACADEMIC JOURNEY</Title>
      <ol className="timeline">
        {timeline.map(t => (
          <motion.li key={t.year + t.title} {...reveal}>
            <span className="yr mono">{t.year}</span>
            <h3>{t.title}</h3><p className="place">{t.place}</p>{t.text && <p>{t.text}</p>}
          </motion.li>
        ))}
      </ol>
    </section>
  )
}

export function Internship() {
  return (
    <section className="intern">
      <motion.div {...reveal}>
        <h2>READY TO LEARN. READY TO BUILD.</h2>
        <p>Actuellement à la recherche d’un stage en développement digital, je souhaite mettre en pratique mes connaissances, découvrir un environnement professionnel et continuer à développer mes compétences.</p>
        <div className="btns">
          <a className="btn light" href={links.cv} download>Télécharger mon CV <FiDownload /></a>
          <a className="btn ghost" href="#contact">Me contacter <FiMail /></a>
        </div>
      </motion.div>
    </section>
  )
}

export function Contact() {
  const [v, setV] = useState({ name: '', email: '', message: '' })
  const [err, setErr] = useState({})
  const [status, setStatus] = useState(null)
  const submit = e => {
    e.preventDefault()
    const er = {}
    if (v.name.trim().length < 2) er.name = 'Entrez votre nom.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) er.email = 'Entrez une adresse e-mail valide.'
    if (v.message.trim().length < 10) er.message = 'Le message doit contenir au moins 10 caractères.'
    setErr(er)
    if (Object.keys(er).length) return setStatus('error')
    // Pas de serveur : ouvre le client mail avec le message pré-rempli.
    location.href = `mailto:${links.email}?subject=${encodeURIComponent('Contact portfolio — ' + v.name)}&body=${encodeURIComponent(v.message + '\n\n' + v.name + ' (' + v.email + ')')}`
    setStatus('ok')
  }
  const set = k => e => setV({ ...v, [k]: e.target.value })
  return (
    <section id="contact" className="section contact">
      <Title sub="// contact">LET’S BUILD SOMETHING TOGETHER.</Title>
      <div className="split">
        <motion.div className="win" {...reveal}>
          <div className="bar"><b /><b /><b /><span className="mono">terminal</span></div>
          <pre className="mono">{`$ npm run contact\n\n> Let's connect and create\n  something meaningful.\n\n`}</pre>
          <div className="clinks">
            <a href={`mailto:${links.email}`}><FiMail /> {links.email}</a>
            <a href={links.github} target="_blank" rel="noreferrer"><FiGithub /> wiamtamoussine5-sys</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /> wiam-tamoussine</a>
          </div>
        </motion.div>
        <motion.form className="form" onSubmit={submit} noValidate {...reveal}>
          {[['name', 'Nom', 'text'], ['email', 'E-mail', 'email']].map(([k, l, t]) => (
            <label key={k}>{l}<input type={t} value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} />{err[k] && <small role="alert">{err[k]}</small>}</label>
          ))}
          <label>Message<textarea rows="5" value={v.message} onChange={set('message')} aria-invalid={!!err.message} />{err.message && <small role="alert">{err.message}</small>}</label>
          <button className="btn primary" type="submit">Envoyer par e-mail</button>
          {status === 'ok' && <p className="ok" role="status">Votre application e-mail s’est ouverte avec le message prêt à envoyer.</p>}
          {status === 'error' && <p className="ko" role="status">Corrigez les champs indiqués puis réessayez.</p>}
        </motion.form>
      </div>
    </section>
  )
}

export function Footer({ onReplay }) {
  return (
    <footer className="footer">
      <p>Designed &amp; Developed by Wiam Tamoussine.</p>
      <div>
        <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
        <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
        <a href={`mailto:${links.email}`} aria-label="E-mail"><FiMail /></a>
        <button onClick={onReplay}>Replay Intro</button>
      </div>
    </footer>
  )
}

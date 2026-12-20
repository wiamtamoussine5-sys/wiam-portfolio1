import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { nav } from '../data/data'

export default function Navbar() {
  const [active, setActive] = useState('accueil')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    nav.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <motion.header className="nav" initial={{ y: -60 }} animate={{ y: 0 }}>
      <a href="#accueil" className="logo" aria-label="W.T accueil">W.T<span className="cursor sm" /></a>
      <nav className={open ? 'open' : ''} aria-label="Navigation principale">
        {nav.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={active === id ? 'active' : ''}>
            {label}{active === id && <motion.i layoutId="ind" />}
          </a>
        ))}
      </nav>
      <button className="burger" onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open}>{open ? <FiX /> : <FiMenu />}</button>
    </motion.header>
  )
}

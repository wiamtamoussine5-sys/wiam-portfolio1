import { useEffect } from 'react'
import { motion } from 'framer-motion'

const LETTERS = 'PORTFOLIO'.split('')

export default function Intro({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3200)
    return () => clearTimeout(t)
  }, [])

  return (
    <motion.div className="intro" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <div className="intro-type">
        <h1 aria-label="Portfolio">
          {LETTERS.map((c, i) => (
            <motion.span key={i} aria-hidden initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}>{c}</motion.span>
          ))}
          <span className="cursor" aria-hidden />
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>A CREATIVE DEVELOPER EXPERIENCE</motion.p>
        <motion.div className="loader" initial={{ width: 0 }} animate={{ width: 220 }} transition={{ duration: 3, ease: 'linear' }} />
        <div className="intro-actions"><button onClick={onDone}>Passer l’intro</button></div>
      </div>
    </motion.div>
  )
}

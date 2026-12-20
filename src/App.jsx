import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import { Hero, About, Toolkit, Projects, Journey, Internship, Contact, Footer } from './sections/Sections'

export default function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [run, setRun] = useState(0)
  const replay = () => { scrollTo(0, 0); setRun(r => r + 1); setShowIntro(true) }
  return (
    <>
      <Cursor />
      <AnimatePresence>{showIntro && <Intro key={run} onDone={() => setShowIntro(false)} />}</AnimatePresence>
      {!showIntro && (
        <>
          <Navbar />
          <main>
            <Hero /><About /><Toolkit /><Projects /><Journey /><Internship /><Contact />
          </main>
          <Footer onReplay={replay} />
        </>
      )}
    </>
  )
}

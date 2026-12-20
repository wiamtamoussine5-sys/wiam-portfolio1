import { useEffect, useState } from 'react'
export default function useTyped(lines, speed = 28, start = true) {
  const [out, setOut] = useState('')
  useEffect(() => {
    if (!start) return
    const text = lines.join('\n')
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setOut(text); return }
    let i = 0
    const id = setInterval(() => { i++; setOut(text.slice(0, i)); if (i >= text.length) clearInterval(id) }, speed)
    return () => clearInterval(id)
  }, [start])
  return out
}

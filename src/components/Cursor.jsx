import { useEffect, useRef } from 'react'
export default function Cursor() {
  const r = useRef(null)
  useEffect(() => {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return
    const m = e => r.current && (r.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`)
    addEventListener('mousemove', m)
    return () => removeEventListener('mousemove', m)
  }, [])
  return <div ref={r} className="dot" aria-hidden />
}

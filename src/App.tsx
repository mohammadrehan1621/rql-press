import { useEffect } from 'react'
import Lenis from 'lenis'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { FloatingRail } from './components/FloatingRail'
import { Home } from './pages/Home'
import { Library } from './pages/Library'
import { Reader } from './pages/Reader'
import { History } from './pages/History'

export function App() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    })
    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <BrowserRouter>
      <Navbar />
      <FloatingRail />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/library" element={<Library />} />
        <Route path="/history" element={<History />} />
        <Route path="/read/:slug/:chapter" element={<Reader />} />
      </Routes>
      <footer style={{ borderTop: '1px solid rgba(20,20,22,0.1)', padding: '1.5rem 2rem', textAlign: 'center', fontSize: '0.78rem', color: '#5b554c', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.25rem' }}>
        <span>RQL Press · Rehan Quant Lab</span>
        <nav aria-label="Press legal navigation" style={{ display: 'flex', gap: '1rem' }}>
          <a href="/research/" style={{ color: 'inherit' }}>Publication Terms</a>
          <a href="/terms/" style={{ color: 'inherit' }}>Terms</a>
          <a href="/privacy/" style={{ color: 'inherit' }}>Privacy</a>
          <a href="/eula/" style={{ color: 'inherit' }}>EULA</a>
        </nav>
      </footer>
    </BrowserRouter>
  )
}

export default App

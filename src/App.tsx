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
    </BrowserRouter>
  )
}

export default App

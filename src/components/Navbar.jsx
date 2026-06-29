import { useState, useEffect } from 'react'
import { Github, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['About', 'Skills', 'Education', 'Projects', 'Contact']

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b"
        style={{
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          background: scrolled ? 'rgba(9,9,11,0.9)' : 'rgba(9,9,11,0.8)',
          borderColor: scrolled ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.05)',
          transition: 'background 0.3s, border-color 0.3s',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" onClick={e => handleNavClick(e, 'body')} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <span className="text-sm font-semibold text-white">DR</span>
            </div>
            <span className="text-sm font-semibold text-white hidden sm:block">David Ruthish</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="nav-link"
                onClick={e => handleNavClick(e, `#${l.toLowerCase()}`)}>
                {l}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href="https://github.com/davidruthishkiran-jpg" target="_blank" rel="noreferrer"
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
              <Github className="w-4 h-4 text-zinc-400" />
            </a>
            <button
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              onClick={() => setMobileOpen(true)}>
              <Menu className="w-4 h-4 text-zinc-400" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <button
          className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
          onClick={() => setMobileOpen(false)}>
          <X className="w-4 h-4 text-zinc-400" />
        </button>
        {links.map(l => (
          <a key={l} href={`#${l.toLowerCase()}`}
            onClick={e => handleNavClick(e, `#${l.toLowerCase()}`)}>
            {l}
          </a>
        ))}
      </div>
    </>
  )
}

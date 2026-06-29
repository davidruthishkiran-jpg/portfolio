export default function Footer() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="py-10 px-4 md:px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <span className="text-[9px] font-semibold text-white">DR</span>
          </div>
          <span className="text-xs text-zinc-600">© 2025 David Ruthish Kiran K. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="https://github.com/davidruthishkiran-jpg" target="_blank" rel="noreferrer"
            className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">GitHub</a>
          <a href="https://linkedin.com/in/david-ruthish-kiran-kambham" target="_blank" rel="noreferrer"
            className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">LinkedIn</a>
          <a href="#contact" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors"
            onClick={e => handleScroll(e, '#contact')}>Contact</a>
        </div>
      </div>
    </footer>
  )
}

import { Github, Mail, MapPin, ChevronDown } from 'lucide-react'

export default function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-32 pb-20 px-4 md:px-6 relative">
      {/* Hero glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)', filter: 'blur(64px)' }} />

      <div className="max-w-7xl mx-auto w-full flex flex-col items-center text-center">

        {/* Status badge */}
        <div className="animate-fade-in-up flex items-center gap-2 px-4 py-2 rounded-full mb-8"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="status-dot" />
          <span className="text-xs font-medium text-emerald-400">Open to Work</span>
          <span className="text-xs text-zinc-500">· Guntur · On-site · Hybrid · Remote</span>
        </div>

        {/* Profile image */}
        <div className="animate-fade-in-up delay-100 mb-8">
          <div className="profile-ring">
            <img
              src="https://picsum.photos/seed/davidruthish/200/200.jpg"
              alt="David Ruthish Kiran"
              className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover block"
            />
          </div>
        </div>

        {/* Name */}
        <h1 className="animate-fade-in-up delay-200 text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-tight text-gradient mb-6">
          David Ruthish<br />Kiran K.
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up delay-300 text-base md:text-lg font-light leading-relaxed text-zinc-400 max-w-2xl mb-4">
          B.Tech Student at <span className="text-zinc-300">KL University</span>, passionate about building
          full-stack applications with modern technologies.
        </p>

        <p className="animate-fade-in-up delay-400 text-sm text-zinc-500 mb-10 flex items-center justify-center gap-2">
          <MapPin className="w-3.5 h-3.5" />
          Greater Hyderabad Area, India
        </p>

        {/* CTA */}
        <div className="animate-fade-in-up delay-500 flex flex-col sm:flex-row items-center gap-4">
          <a href="https://github.com/davidruthishkiran-jpg" target="_blank" rel="noreferrer" className="btn-primary">
            <Github className="w-3.5 h-3.5" />
            View GitHub
          </a>
          <a href="#contact" className="btn-secondary" onClick={e => handleScroll(e, '#contact')}>
            <Mail className="w-3.5 h-3.5" />
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in-up delay-700 mt-20 flex flex-col items-center gap-2 text-zinc-600">
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>
    </section>
  )
}

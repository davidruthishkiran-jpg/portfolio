import { Github, ExternalLink } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

export default function GitHubCTA() {
  const ref = useReveal()

  return (
    <section className="py-24 md:py-32 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="reveal glass-card rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] rounded-full opacity-30 pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)', filter: 'blur(40px)' }} />

          <div className="relative">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Github className="w-8 h-8 text-zinc-300" />
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-gradient mb-4">
              Check out my GitHub
            </h2>
            <p className="text-zinc-400 font-light text-base md:text-lg max-w-lg mx-auto mb-8">
              Explore my repositories, contributions, and code. Everything I build is open and available for review.
            </p>
            <a href="https://github.com/davidruthishkiran-jpg" target="_blank" rel="noreferrer" className="btn-primary">
              <ExternalLink className="w-3.5 h-3.5" />
              github.com/davidruthishkiran-jpg
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

import { MapPin, GraduationCap } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const coursework = ['Java', 'FastAPI', 'MongoDB', 'Spring MVC', 'PostgreSQL', 'React Native']

export default function Education() {
  const titleRef = useReveal()
  const contentRef = useReveal()

  return (
    <section id="education" className="py-24 md:py-32 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div ref={titleRef} className="reveal text-center mb-16">
          <span className="section-label">Education</span>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-gradient mt-3">
            Academic background
          </h2>
        </div>

        <div ref={contentRef} className="reveal max-w-2xl mx-auto">
          {/* KL University */}
          <div className="relative pl-10 pb-12">
            <div className="timeline-line" />
            <div className="timeline-dot absolute left-[10px] top-1" />
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
                <div>
                  <h3 className="text-xl font-medium tracking-tight text-white">KL University</h3>
                  <p className="text-sm text-zinc-500">Vaddeswaram, Andhra Pradesh</p>
                </div>
                <span className="text-[10px] font-medium uppercase tracking-wider text-emerald-400 px-3 py-1 rounded-full"
                  style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
                  Pursuing
                </span>
              </div>

              <p className="text-sm text-zinc-300 mb-4">Bachelor of Technology (B.Tech)</p>

              <div className="mb-4">
                <span className="text-xs text-zinc-500 uppercase tracking-wider">Relevant Coursework</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {coursework.map(c => (
                    <span key={c} className="text-xs px-3 py-1.5 rounded-lg text-zinc-400"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.05)' }}>
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3 h-3" /> Guntur District
                </span>
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="w-3 h-3" /> Undergraduate
                </span>
              </div>
            </div>
          </div>

          {/* Next chapter */}
          <div className="relative pl-10">
            <div className="timeline-dot absolute left-[10px] top-1" style={{ borderColor: '#3f3f46' }} />
            <div className="glass-card rounded-2xl p-6 md:p-8 opacity-50">
              <h3 className="text-xl font-medium tracking-tight text-zinc-500">Next Chapter</h3>
              <p className="text-sm text-zinc-600 mt-1">Ready to begin my professional journey</p>
              <div className="flex items-center gap-2 mt-3">
                <div className="w-2 h-2 rounded-full" style={{ background: '#f97316' }} />
                <span className="text-xs" style={{ color: 'rgba(249,115,22,0.7)' }}>Open to opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

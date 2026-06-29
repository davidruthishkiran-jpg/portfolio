import { useRef, useEffect } from 'react'
import { Server, Database, Smartphone, Code2, Zap, Leaf, Globe, FileCode } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const skills = [
  {
    icon: <Server className="w-5 h-5 text-emerald-400" />,
    iconBg: 'bg-emerald-500/10 border-emerald-500/20',
    title: 'Backend',
    badges: [
      { icon: <Code2 className="w-3.5 h-3.5 text-orange-400" />, label: 'Java' },
      { icon: <Zap className="w-3.5 h-3.5 text-green-400" />, label: 'FastAPI' },
      { icon: <Leaf className="w-3.5 h-3.5 text-green-500" />, label: 'Spring MVC' },
    ],
  },
  {
    icon: <Database className="w-5 h-5 text-blue-400" />,
    iconBg: 'bg-blue-500/10 border-blue-500/20',
    title: 'Databases',
    badges: [
      { icon: <Database className="w-3.5 h-3.5 text-blue-400" />, label: 'PostgreSQL' },
      { icon: <Database className="w-3.5 h-3.5 text-green-400" />, label: 'MongoDB' },
    ],
  },
  {
    icon: <Smartphone className="w-5 h-5 text-purple-400" />,
    iconBg: 'bg-purple-500/10 border-purple-500/20',
    title: 'Frontend & Mobile',
    badges: [
      { icon: <Smartphone className="w-3.5 h-3.5 text-cyan-400" />, label: 'React Native' },
      { icon: <Globe className="w-3.5 h-3.5 text-yellow-400" />, label: 'HTML / CSS' },
      { icon: <FileCode className="w-3.5 h-3.5 text-yellow-300" />, label: 'JavaScript' },
    ],
  },
]

const bars = [
  { label: 'Java / Spring MVC', level: 'Advanced', pct: '85%', color: 'from-orange-500 to-orange-400' },
  { label: 'FastAPI (Python)',   level: 'Intermediate', pct: '75%', color: 'from-green-500 to-green-400' },
  { label: 'PostgreSQL',         level: 'Advanced', pct: '80%', color: 'from-blue-500 to-blue-400' },
  { label: 'MongoDB',            level: 'Intermediate', pct: '70%', color: 'from-green-600 to-green-400' },
  { label: 'React Native',       level: 'Intermediate', pct: '65%', color: 'from-cyan-500 to-cyan-400' },
]

function SkillBarsBlock() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('active')
          el.querySelectorAll('[data-target]').forEach((bar, i) => {
            setTimeout(() => {
              bar.style.width = bar.dataset.target
            }, i * 150)
          })
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="reveal glass-card rounded-2xl p-6 md:p-8">
      <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-6">
        Proficiency Overview
      </h3>
      <div className="space-y-5">
        {bars.map(b => (
          <div key={b.label}>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-zinc-300">{b.label}</span>
              <span className="text-xs text-zinc-500">{b.level}</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
              <div
                className={`skill-bar bg-gradient-to-r ${b.color}`}
                data-target={b.pct}
                style={{ width: '0%' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const titleRef = useReveal()
  const cardsRef = useReveal()

  return (
    <section id="skills" className="py-24 md:py-32 px-4 md:px-6 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(96,165,250,0.1) 0%, transparent 70%)', filter: 'blur(64px)' }} />

      <div className="max-w-7xl mx-auto relative">
        <div ref={titleRef} className="reveal text-center mb-16">
          <span className="section-label">Technical Skills</span>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-gradient mt-3">
            Technologies I work with
          </h2>
        </div>

        <div ref={cardsRef} className="reveal grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
          {skills.map(s => (
            <div key={s.title} className="glass-card rounded-2xl p-6 md:p-8">
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-5 ${s.iconBg}`}>
                {s.icon}
              </div>
              <h3 className="text-lg font-medium tracking-tight text-white mb-4">{s.title}</h3>
              <div className="flex flex-wrap gap-2">
                {s.badges.map(b => (
                  <span key={b.label} className="tech-badge text-xs">
                    {b.icon}{b.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <SkillBarsBlock />
      </div>
    </section>
  )
}

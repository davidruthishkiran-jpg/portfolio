import { useReveal } from '../hooks/useReveal'

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" className="py-24 md:py-32 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="reveal flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">

          {/* Image */}
          <div className="lg:w-2/5 flex-shrink-0">
            <div className="glass-card rounded-2xl overflow-hidden">
              <img
                src="https://picsum.photos/seed/coding-workspace/600/700.jpg"
                alt="Workspace"
                className="w-full object-cover project-img"
                style={{ height: '350px' }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="lg:w-3/5">
            <span className="section-label">About Me</span>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-gradient mt-3 mb-6">
              Turning ideas into<br />real-world software
            </h2>
            <p className="text-base md:text-lg font-light leading-relaxed text-zinc-400 mb-6">
              I'm a B.Tech student at KL University, Vaddeswaram, with a strong foundation in
              both backend and frontend technologies. My coursework spans Java, Spring MVC,
              FastAPI, PostgreSQL, MongoDB, and React Native — giving me a versatile toolkit
              for building complete applications.
            </p>
            <p className="text-base md:text-lg font-light leading-relaxed text-zinc-400 mb-8">
              I'm currently open to work opportunities around Guntur and beyond,
              whether on-site, hybrid, or remote. I thrive in environments where I can
              learn quickly and contribute meaningfully from day one.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '6+', label: 'Technologies' },
                { value: 'B.Tech', label: 'Degree Pursuing' },
                { value: 'Full-Stack', label: 'Development' },
                { value: 'Active', label: 'Job Seeker', isStatus: true },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4">
                  {stat.isStatus ? (
                    <div className="flex items-center gap-2">
                      <div className="status-dot" />
                      <div className="text-2xl font-semibold text-emerald-400">{stat.value}</div>
                    </div>
                  ) : (
                    <div className="text-2xl font-semibold text-white mb-1">{stat.value}</div>
                  )}
                  <div className="text-xs text-zinc-500 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

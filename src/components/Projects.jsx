import { Github } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const projects = [
  {
    img: 'https://picsum.photos/seed/java-spring-api/600/400.jpg',
    alt: 'Spring MVC API',
    category: 'Backend',
    categoryColor: 'text-orange-400',
    categoryBg: 'rgba(249,115,22,0.1)',
    title: 'REST API with Spring MVC',
    desc: 'Built a RESTful API service using Java and Spring MVC framework with PostgreSQL for data persistence.',
    tags: ['Java', 'Spring MVC', 'PostgreSQL'],
  },
  {
    img: 'https://picsum.photos/seed/fastapi-python-proj/600/400.jpg',
    alt: 'FastAPI Project',
    category: 'Backend',
    categoryColor: 'text-green-400',
    categoryBg: 'rgba(34,197,94,0.1)',
    title: 'FastAPI Microservice',
    desc: 'Developed a high-performance API using Python\'s FastAPI with MongoDB for flexible document storage.',
    tags: ['Python', 'FastAPI', 'MongoDB'],
  },
  {
    img: 'https://picsum.photos/seed/react-native-mobile/600/400.jpg',
    alt: 'React Native App',
    category: 'Mobile',
    categoryColor: 'text-cyan-400',
    categoryBg: 'rgba(6,182,212,0.1)',
    title: 'Cross-Platform Mobile App',
    desc: 'Created a mobile application using React Native for both Android and iOS with a clean UI/UX.',
    tags: ['React Native', 'JavaScript', 'CSS'],
  },
]

function ProjectCard({ project }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal glass-card rounded-2xl overflow-hidden group">
      <div className="overflow-hidden h-48">
        <img src={project.img} alt={project.alt} className="w-full h-full object-cover project-img" />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-[10px] font-medium uppercase tracking-wider ${project.categoryColor} px-2.5 py-1 rounded-full`}
            style={{ background: project.categoryBg }}>
            {project.category}
          </span>
        </div>
        <h3 className="text-lg font-medium tracking-tight text-white mb-2">{project.title}</h3>
        <p className="text-sm font-light text-zinc-400 leading-relaxed mb-4">{project.desc}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map(t => (
            <span key={t} className="text-[10px] px-2 py-0.5 rounded text-zinc-500"
              style={{ background: 'rgba(255,255,255,0.05)' }}>
              {t}
            </span>
          ))}
        </div>
        <a href="https://github.com/davidruthishkiran-jpg" target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors">
          <Github className="w-3.5 h-3.5" /> View Code
        </a>
      </div>
    </div>
  )
}

export default function Projects() {
  const titleRef = useReveal()
  const ctaRef = useReveal()

  return (
    <section id="projects" className="py-24 md:py-32 px-4 md:px-6 relative">
      <div className="absolute top-1/3 right-0 w-[400px] h-[300px] rounded-full opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.1) 0%, transparent 70%)', filter: 'blur(64px)' }} />

      <div className="max-w-7xl mx-auto relative">
        <div ref={titleRef} className="reveal text-center mb-16">
          <span className="section-label">Projects</span>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-gradient mt-3">
            Things I've built
          </h2>
          <p className="text-zinc-500 text-base font-light mt-4 max-w-lg mx-auto">
            A selection of academic and personal projects showcasing my skills across the stack.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map(p => <ProjectCard key={p.title} project={p} />)}
        </div>

        <div ref={ctaRef} className="reveal text-center mt-12">
          <a href="https://github.com/davidruthishkiran-jpg" target="_blank" rel="noreferrer" className="btn-secondary">
            <Github className="w-3.5 h-3.5" />
            View All Repositories
          </a>
        </div>
      </div>
    </section>
  )
}

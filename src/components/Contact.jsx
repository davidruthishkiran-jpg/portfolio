import { useState } from 'react'
import { Send, Github, Linkedin, Mail, CheckCircle } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

export default function Contact() {
  const titleRef = useReveal()
  const formRef = useReveal()
  const [toast, setToast] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setToast(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setToast(false), 3000)
  }

  const inputClass = `w-full px-4 py-3 rounded-xl text-white text-sm focus:outline-none transition-colors`
  const inputStyle = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
  }
  const inputFocusStyle = {
    borderColor: 'rgba(255,255,255,0.25)',
  }

  return (
    <section id="contact" className="py-24 md:py-32 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div ref={titleRef} className="reveal text-center mb-16">
          <span className="section-label">Contact</span>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-gradient mt-3">
            Let's connect
          </h2>
          <p className="text-zinc-500 text-base font-light mt-4 max-w-lg mx-auto">
            I'm currently open to work. Whether you have an opportunity or just want to say hi, I'd love to hear from you.
          </p>
        </div>

        <div ref={formRef} className="reveal max-w-xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs text-zinc-500 uppercase tracking-wider mb-2 block">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  required
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className={inputClass}
                  style={inputStyle}
                  onFocus={e => Object.assign(e.target.style, inputFocusStyle)}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>
              <div>
                <label className="text-xs text-zinc-500 uppercase tracking-wider mb-2 block">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  required
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className={inputClass}
                  style={inputStyle}
                  onFocus={e => Object.assign(e.target.style, inputFocusStyle)}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-zinc-500 uppercase tracking-wider mb-2 block">Subject</label>
              <input
                type="text"
                placeholder="What's this about?"
                value={form.subject}
                onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                className={inputClass}
                style={inputStyle}
                onFocus={e => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>

            <div>
              <label className="text-xs text-zinc-500 uppercase tracking-wider mb-2 block">Message</label>
              <textarea
                rows={5}
                placeholder="Tell me about the opportunity..."
                required
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                className={`${inputClass} resize-none`}
                style={inputStyle}
                onFocus={e => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>

            <button type="submit" className="btn-primary w-full justify-center">
              <Send className="w-3.5 h-3.5" />
              Send Message
            </button>
          </form>

          {/* Social links */}
          <div className="mt-10 flex items-center justify-center gap-4">
            {[
              { href: 'https://github.com/davidruthishkiran-jpg', icon: <Github className="w-5 h-5" /> },
              { href: 'https://linkedin.com/in/david-ruthish-kiran-kambham', icon: <Linkedin className="w-5 h-5" /> },
              { href: 'mailto:davidruthishkiran@gmail.com', icon: <Mail className="w-5 h-5" /> },
            ].map((s, i) => (
              <a key={i} href={s.href} target={s.href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer"
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 text-zinc-500 hover:text-white"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Toast */}
      <div className={`toast ${toast ? 'show' : ''}`}>
        <CheckCircle className="w-4 h-4" />
        Message sent successfully!
      </div>
    </section>
  )
}

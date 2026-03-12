import { useState, useRef, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { GridPattern } from '@/components/ui/grid-pattern'

// ─── EmailJS Configuration ───
// Reemplaza estos valores con los de tu cuenta de EmailJS (https://emailjs.com)
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'   // Ej: 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID' // Ej: 'template_xyz789'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'    // Ej: 'aBcDeFgHiJkLmN'

function App() {
  const formRef = useRef<HTMLFormElement>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return

    setSending(true)
    setError(false)

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY,
      )
      setSubmitted(true)
    } catch (err) {
      console.error('EmailJS error:', err)
      setError(true)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Grid Pattern Background */}
      <GridPattern
        width={60}
        height={60}
        x={-1}
        y={-1}
        className="absolute inset-0 h-full w-full fill-white/[0.02] stroke-white/[0.06] [mask-image:radial-gradient(900px_circle_at_center,white,transparent)]"
        squares={[
          [4, 4],
          [8, 2],
          [12, 6],
          [3, 8],
          [7, 10],
          [15, 3],
          [10, 8],
          [2, 12],
          [14, 10],
          [6, 14],
          [18, 5],
          [11, 12],
          [5, 2],
          [16, 8],
          [9, 15],
        ]}
      />

      {/* Ambient glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/[0.02] rounded-full blur-3xl animate-pulse-soft" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-white/[0.015] rounded-full blur-3xl animate-pulse-soft delay-1000" style={{ animationDelay: '1.5s' }} />

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <header className="text-center mb-20">
          {/* Badge */}
          <div className="animate-fade-in-up mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-xs tracking-[0.2em] uppercase text-neutral-400">
              <span className="w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse-soft" />
              Sitio en construcción
            </span>
          </div>

          {/* Name */}
          <h1 className="animate-fade-in-up delay-200 font-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-[0.04em] text-white mb-6 leading-[0.95]">
            HAAS <span className="text-neutral-500 font-light">/</span> Arquitectos
          </h1>
        </header>

        {/* Divider */}
        <div className="divider-line animate-fade-in delay-500 mb-16 max-w-lg mx-auto" />

        {/* Message */}
        <div className="text-center mb-16 animate-fade-in-up delay-500">
          <p className="text-neutral-400 text-base sm:text-lg leading-relaxed max-w-lg mx-auto">
            Estamos preparando nuestro nuevo sitio web para mostrarle
            nuestros proyectos y servicios de arquitectura.
          </p>
        </div>

        {/* Contact Form Card */}
        <div className="glass-card p-8 sm:p-10 max-w-lg mx-auto animate-fade-in-up delay-600">
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-white mb-3">
              Contáctenos
            </h2>
            <p className="text-neutral-500 text-sm">
              ¿Tiene un proyecto en mente? Estamos disponibles para conversar.
            </p>
          </div>

          {!submitted ? (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs uppercase tracking-widest text-neutral-500 mb-2">
                    Nombre
                  </label>
                  <input
                    id="contact-name"
                    name="from_name"
                    type="text"
                    required
                    placeholder="Su nombre"
                    className="contact-input"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs uppercase tracking-widest text-neutral-500 mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="from_email"
                    type="email"
                    required
                    placeholder="su@email.com"
                    className="contact-input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs uppercase tracking-widest text-neutral-500 mb-2">
                  Teléfono <span className="text-neutral-600">(opcional)</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="+56 9 1234 5678"
                  className="contact-input"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs uppercase tracking-widest text-neutral-500 mb-2">
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Cuéntenos sobre su proyecto..."
                  className="contact-input contact-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              {error && (
                <p className="text-red-400 text-sm text-center">
                  Hubo un error al enviar. Por favor intente nuevamente.
                </p>
              )}

              <button type="submit" disabled={sending} className="contact-button disabled:opacity-50 disabled:cursor-not-allowed">
                {sending ? 'Enviando...' : 'Enviar Mensaje'}
              </button>
            </form>
          ) : (
            <div className="text-center py-8 animate-fade-in-up">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-white/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-display text-xl text-white mb-2">Mensaje enviado</h3>
              <p className="text-neutral-400 text-sm mb-6">
                Gracias por contactarnos. Le responderemos a la brevedad.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false)
                  setFormData({ name: '', email: '', phone: '', message: '' })
                }}
                className="text-neutral-400 text-sm underline underline-offset-4 hover:text-white transition-colors"
              >
                Enviar otro mensaje
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 animate-fade-in delay-800">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>
          <p className="text-neutral-600 text-xs tracking-widest uppercase">
            © {new Date().getFullYear()} HAAS / Arquitectos
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App

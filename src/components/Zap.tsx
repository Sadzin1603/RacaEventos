import { useEffect, useState } from 'react'
import { WHATSAPP } from '../content/site'

/** Botão flutuante do WhatsApp; aparece depois da abertura e some no formulário. */
export default function Zap() {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const conferir = () => {
      const bloco = document.querySelector('#agende [data-sem-zap]')?.getBoundingClientRect()
      const noFormulario = !!bloco && bloco.top < window.innerHeight && bloco.bottom > 0
      setVisivel(window.scrollY > window.innerHeight * 0.6 && !noFormulario)
    }
    conferir()
    window.addEventListener('scroll', conferir, { passive: true })
    return () => window.removeEventListener('scroll', conferir)
  }, [])

  return (
    <a
      href={`https://wa.me/${WHATSAPP}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar no WhatsApp"
      inert={!visivel}
      className={`zap ${visivel ? '' : 'translate-y-24 opacity-0'}`}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
        <path d="M3 21l1.6-4.6A9 9 0 1 1 8 19.6z" />
        <path d="M8.5 8.5c0 4 3 7 7 7l1-1.8-2.4-1.2-1 1c-1.4-.5-2.6-1.7-3.1-3.1l1-1-1.2-2.4z" />
      </svg>
      <span aria-hidden className="conv-zap-texto">Chamar no WhatsApp</span>
    </a>
  )
}

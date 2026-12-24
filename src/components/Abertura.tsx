import { useEffect, useRef, useState } from 'react'
import foto720 from '../assets/abertura-720.webp'
import foto1080 from '../assets/abertura-1080.webp'
import foto from '../assets/abertura-1424.webp'
import { VIDEO_ABERTURA } from '../content/site'

/** Abre perto dos óculos, com as luzes da pista dentro das lentes, e afasta até mostrar os dois. */
function Foto() {
  return (
    <div className="abertura-foto">
      <img src={foto} srcSet={`${foto720} 720w, ${foto1080} 1080w, ${foto} 1424w`} sizes="(max-width: 767px) 128vw, 87vh" width={1424} height={1640} fetchPriority="high" alt="Ruh e Cleo de óculos espelhados atrás da mesa de som" />
      <span aria-hidden className="lente lente-ruh"><i /></span>
      <span aria-hidden className="lente lente-cleo"><i /></span>
    </div>
  )
}

function Video() {
  const video = useRef<HTMLVideoElement>(null)
  const [pausado, setPausado] = useState(true)
  const alternar = () => (video.current?.paused ? video.current.play() : video.current?.pause())

  // Só toca sozinho para quem não pediu menos movimento
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.current?.play().catch(() => {})
  }, [])

  return (
    <>
      <video ref={video} aria-label="Cleo e Ruh tocando" className="abertura-video" src={VIDEO_ABERTURA} poster={foto} muted loop playsInline onPlay={() => setPausado(false)} onPause={() => setPausado(true)} />
      <button type="button" onClick={alternar} className="botao-linha absolute right-5 bottom-5 z-10 bg-noite text-base">{pausado ? 'Tocar vídeo' : 'Pausar vídeo'}</button>
    </>
  )
}

export default function Abertura() {
  return (
    <section id="inicio" className="abertura">
      {VIDEO_ABERTURA ? <Video /> : <Foto />}
      <div className="miolo abertura-texto">
        <h1>Cleo<br />e Ruh</h1>
        <p className="mt-5 mb-7 max-w-[25em] text-lg md:text-xl">Dupla de DJs de São Paulo. Tocamos em casamento, festa privada e evento de empresa, na capital e região.</p>
        <a href="#agende" className="botao">Pedir orçamento</a>
      </div>
    </section>
  )
}

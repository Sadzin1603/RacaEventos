import { useRef, useState } from 'react'
import logo from '../assets/Logo.png'
import foto from '../assets/abertura-duo.jpg'
import { GALERIA } from '../content/galeria'
import { VIDEO_ABERTURA } from '../content/site'
import { moverPalco, pararPalco, seguirMouse } from '../lib/efeitos'

const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Abertura() {
  const video = useRef<HTMLVideoElement>(null)
  const [pausado, setPausado] = useState(false)
  const alternar = () => (video.current?.paused ? video.current.play() : video.current?.pause())

  return (
    <section id="inicio" onMouseMove={seguirMouse} onPointerMove={moverPalco} onPointerLeave={pararPalco} className="relative flex min-h-svh flex-col overflow-hidden">
      {/* foto ou vídeo ao fundo */}
      <div className="palco-foto overflow-hidden">
        <div className="palco-fundo absolute inset-0">
          {VIDEO_ABERTURA && !semMovimento ? (
            <video ref={video} aria-label="Cleo e Ruh tocando" className="size-full object-cover" src={VIDEO_ABERTURA} poster={foto} autoPlay muted loop playsInline onPlay={() => setPausado(false)} onPause={() => setPausado(true)} />
          ) : (
            <div className="lentes-foto">
              <img className="size-full brightness-115 saturate-110" src={foto} width={1424} height={1640} fetchPriority="high" alt="Ruh e Cleo de óculos espelhados atrás da mesa de som" />
              <span aria-hidden className="lente lente-ruh" />
              <span aria-hidden className="lente lente-cleo" />
              <span aria-hidden className="estrela estrela-ruh" />
              <span aria-hidden className="estrela estrela-cleo" />
            </div>
          )}
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-preto via-transparent to-preto/20" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-preto via-preto/20 to-transparent lg:block landscape:block" />
      </div>

      <div aria-hidden className="palco-luzes pointer-events-none absolute inset-0">
        <div className="luz -left-32 top-10 size-96 bg-azul/60 max-md:bg-azul/30" />
        <div className="luz -right-24 bottom-0 size-80 bg-verde/45 [animation-delay:-5s]" />
        <div className="feixe left-[30%]" />
        <div className="feixe left-[62%] [animation-delay:-3s] [filter:blur(14px)_hue-rotate(-70deg)]" />
        <div className="feixe left-[85%] [animation-delay:-1.5s]" />
        <div className="holofote" />
      </div>

      <div className="palco-conteudo relative mx-auto flex w-full max-w-6xl flex-col">
        <img src={logo} alt="RACA Eventos" className="palco-logo entrada drop-shadow-[0_0_35px_rgb(91_116_255/.7)]" />
        <h1 className="palco-titulo">
          <span className="entrada block [--atraso:.15s]">Cleo e Ruh</span>
          <span className="entrada block [--atraso:.3s]">tocando na</span>
          <span className="entrada block [--atraso:.45s]"><span className="degrade">sua festa</span></span>
        </h1>
        <p className="palco-texto entrada text-white/75 [--atraso:.6s]">
          DJs de São Paulo e região para casamentos, festas privadas e eventos de empresa.
        </p>
        <div className="entrada flex flex-wrap items-center gap-3 [--atraso:.75s]">
          <a href="#agende" className="botao">Pedir orçamento</a>
          {GALERIA.length > 0 && <a href="#galeria" className="botao-contorno">Ver fotos</a>}
          {VIDEO_ABERTURA && !semMovimento && (
            <button type="button" onClick={alternar} className="botao-contorno">{pausado ? 'Tocar vídeo' : 'Pausar vídeo'}</button>
          )}
        </div>
      </div>

      {/* convite para rolar, só no computador */}
      {GALERIA.length > 0 && (
        <a href="#galeria" aria-label="Rolar até a galeria" className="palco-rolar">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M6 5l6 6 6-6M6 13l6 6 6-6" />
          </svg>
        </a>
      )}

      <div aria-hidden className="equalizador absolute inset-x-0 bottom-0 justify-between px-1">
        {Array.from({ length: 48 }, (_, i) => (
          <i key={i} className={i % 2 ? 'max-md:hidden' : ''} style={{ animationDelay: `-${(i * 137) % 900}ms`, animationDuration: `${600 + ((i * 53) % 500)}ms` }} />
        ))}
      </div>
    </section>
  )
}

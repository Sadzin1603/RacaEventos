import { useRef, useState } from 'react'
import logo from '../assets/Logo.png'
import foto from '../assets/abertura.jpg'
import { GALERIA } from '../content/galeria'
import { VIDEO_ABERTURA } from '../content/site'
import { seguirMouse } from '../lib/efeitos'

const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Abertura() {
  const video = useRef<HTMLVideoElement>(null)
  const [pausado, setPausado] = useState(false)
  const alternar = () => (video.current?.paused ? video.current.play() : video.current?.pause())

  return (
    <section id="inicio" onMouseMove={seguirMouse} className="relative flex min-h-svh flex-col overflow-hidden">
      {/* foto ou vídeo ao fundo */}
      <div className="absolute inset-x-0 top-0 h-[68svh] md:inset-y-0 md:left-[28%] md:h-full">
        {VIDEO_ABERTURA && !semMovimento ? (
          <video ref={video} aria-label="Cleo e Ruzão tocando" className="size-full object-cover" src={VIDEO_ABERTURA} poster={foto} autoPlay muted loop playsInline onPlay={() => setPausado(false)} onPause={() => setPausado(true)} />
        ) : (
          <img className="size-full object-cover object-[center_20%] [animation:zoom-lento_9s_ease-out_both]" src={foto} alt="Cleo e Ruzão atrás da mesa de som" />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-preto via-preto/10 to-preto/30" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-preto via-preto/20 to-transparent md:block" />
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="luz -left-32 top-10 size-96 bg-azul/60" />
        <div className="luz -right-24 bottom-0 size-80 bg-verde/45 [animation-delay:-5s]" />
        <div className="feixe left-[30%]" />
        <div className="feixe left-[62%] [animation-delay:-3s] [filter:blur(14px)_hue-rotate(-70deg)]" />
        <div className="feixe left-[85%] [animation-delay:-1.5s]" />
        <div className="holofote" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-24 pt-[46svh] md:justify-center md:px-8 md:pb-28 md:pt-24">
        <img src={logo} alt="RACA Eventos" className="entrada mb-8 w-56 drop-shadow-[0_0_35px_rgb(91_116_255/.7)] md:w-[26rem]" />
        <h1 className="mb-6 max-w-xl text-3xl leading-tight md:text-5xl">
          <span className="entrada block [--atraso:.15s]">Cleo e Ruzão</span>
          <span className="entrada block [--atraso:.3s]">tocando na</span>
          <span className="entrada block [--atraso:.45s]"><span className="degrade">sua festa</span></span>
        </h1>
        <p className="entrada mb-9 max-w-md text-lg leading-relaxed text-white/75 [--atraso:.6s]">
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

      <div aria-hidden className="equalizador absolute inset-x-0 bottom-0 justify-between px-1">
        {Array.from({ length: 48 }, (_, i) => (
          <i key={i} className={i % 2 ? 'max-md:hidden' : ''} style={{ animationDelay: `-${(i * 137) % 900}ms`, animationDuration: `${600 + ((i * 53) % 500)}ms` }} />
        ))}
      </div>
    </section>
  )
}

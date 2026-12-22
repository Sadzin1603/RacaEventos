import { useRef, useState } from 'react'
import logo from '../assets/Logo.png'
import foto from '../assets/abertura.jpg'
import { GALERIA } from '../content/galeria'
import { VIDEO_ABERTURA } from '../content/site'
import Lente from './Lente'

const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Abertura() {
  const video = useRef<HTMLVideoElement>(null)
  const [pausado, setPausado] = useState(false)
  const alternar = () => (video.current?.paused ? video.current.play() : video.current?.pause())

  return (
    <section id="inicio" className="pt-16">
      <div className="grid md:min-h-[min(calc(100svh-4rem),760px)] md:grid-cols-[5fr_6fr]">
        <div className="relative h-[52svh] min-h-80 md:order-2 md:h-auto">
          {VIDEO_ABERTURA && !semMovimento ? (
            <>
              <video ref={video} aria-label="Cleo e Ruzão tocando" className="absolute inset-0 size-full object-cover" src={VIDEO_ABERTURA} poster={foto} autoPlay muted loop playsInline onPlay={() => setPausado(false)} onPause={() => setPausado(true)} />
              <button type="button" onClick={alternar} className="absolute bottom-3 right-3 cursor-pointer bg-preto/80 px-4 py-2 text-sm">{pausado ? 'Tocar vídeo' : 'Pausar vídeo'}</button>
            </>
          ) : (
            <img className="absolute inset-0 size-full object-cover object-[center_20%]" src={foto} alt="Cleo e Ruzão atrás da mesa de som" />
          )}
        </div>
        <div className="flex flex-col justify-center px-5 py-12 md:px-8 lg:pl-16">
          <img src={logo} alt="RACA Eventos" className="mb-10 hidden w-full max-w-md md:block" />
          <h1 className="mb-5 text-2xl leading-snug lg:text-3xl">Cleo e Ruzão tocando na sua festa</h1>
          <p className="mb-9 max-w-md text-lg leading-relaxed text-cinza">
            DJs de São Paulo e região para casamentos, festas privadas e eventos de empresa.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#agende" className="botao">Pedir orçamento</a>
            {GALERIA.length > 0 && <a href="#galeria" className="botao-contorno">Ver fotos</a>}
          </div>
        </div>
      </div>
      <Lente />
    </section>
  )
}

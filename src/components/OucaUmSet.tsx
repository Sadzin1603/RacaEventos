import type { SetDeMusica } from '../content/site'
import { seguirMouse } from '../lib/efeitos'

export default function OucaUmSet({ set }: { set: NonNullable<SetDeMusica> }) {
  const youtube = set.plataforma === 'youtube'
  const src = set.plataforma === 'youtube'
    ? `https://www.youtube-nocookie.com/embed/${set.id}`
    : `https://w.soundcloud.com/player/?url=${encodeURIComponent(set.url)}`
  return (
    <section id="set" className="relative overflow-hidden" onMouseMove={seguirMouse}>
      <div aria-hidden className="fotos-luzes">
        <div className="luz left-[5%] bottom-[20%] size-64 bg-verde/30" />
        <div className="luz right-[-5%] top-[20%] size-64 bg-azul/40 [animation-delay:-6s]" />
        <div className="holofote" />
      </div>
      <div className="secao relative">
        <h2 className="titulo" data-revelar>Ouça um <span className="degrade">set</span></h2>
        <div data-revelar>
          <div className="vidro p-3 md:p-5">
            <div aria-hidden className="equalizador mb-3 justify-center">
              {Array.from({ length: 24 }, (_, i) => <i key={i} style={{ animationDelay: `${-((i * 7) % 11) / 10}s` }} />)}
            </div>
            <iframe src={src} title="Set do duo" loading="lazy" allow="encrypted-media; fullscreen" className={`block rounded-xl ${youtube ? 'aspect-video w-full' : 'h-44 w-full'}`} />
          </div>
        </div>
      </div>
    </section>
  )
}

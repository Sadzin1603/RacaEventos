import type { SetDeMusica } from '../content/site'

export default function OucaUmSet({ set }: { set: NonNullable<SetDeMusica> }) {
  const youtube = set.plataforma === 'youtube'
  const src = set.plataforma === 'youtube'
    ? `https://www.youtube-nocookie.com/embed/${set.id}`
    : `https://w.soundcloud.com/player/?url=${encodeURIComponent(set.url)}`
  return (
    <section id="set" className="bloco bg-pano">
      <div className="miolo">
        <h2 className="titulo">Ouça um set</h2>
        <iframe src={src} title="Set do duo" loading="lazy" allow="encrypted-media; fullscreen" className={`block w-full ${youtube ? 'aspect-video' : 'h-44'}`} />
      </div>
    </section>
  )
}

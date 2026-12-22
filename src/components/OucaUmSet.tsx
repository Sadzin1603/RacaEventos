import type { SetDeMusica } from '../content/site'

export default function OucaUmSet({ set }: { set: NonNullable<SetDeMusica> }) {
  const youtube = set.plataforma === 'youtube'
  const src = set.plataforma === 'youtube'
    ? `https://www.youtube-nocookie.com/embed/${set.id}`
    : `https://w.soundcloud.com/player/?url=${encodeURIComponent(set.url)}`
  return (
    <section id="set" className="secao">
      <h2 className="titulo">Ouça um set</h2>
      <iframe src={src} title="Set do duo" loading="lazy" allow="encrypted-media; fullscreen" className={youtube ? 'aspect-video w-full' : 'h-44 w-full'} />
    </section>
  )
}

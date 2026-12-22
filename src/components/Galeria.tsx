import { useRef, useState } from 'react'
import { GALERIA, type Midia } from '../content/galeria'

function Video({ id, titulo }: { id: string; titulo: string }) {
  const [tocando, setTocando] = useState(false)
  const classe = 'aspect-video w-full'
  if (tocando)
    return <iframe ref={el => el?.focus()} className={classe} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={titulo} allow="autoplay; fullscreen; encrypted-media" />
  return (
    <button type="button" onClick={() => setTocando(true)} className={`relative block cursor-pointer ${classe}`}>
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover" />
      <span className="absolute inset-x-0 bottom-0 bg-preto/80 p-3 text-left">Tocar vídeo: {titulo}</span>
    </button>
  )
}

export default function Galeria() {
  const janela = useRef<HTMLDialogElement>(null)
  const fotos = GALERIA.filter(m => m.tipo === 'foto')
  const [indice, setIndice] = useState<number | null>(null)
  const aberta = indice === null ? null : fotos[indice]
  const passar = (n: number) => setIndice(i => (i === null ? i : (i + n + fotos.length) % fotos.length))
  const toque = useRef(0)

  return (
    <section id="galeria" className="secao">
      <h2 className="titulo" data-revelar>Na <span className="degrade">pista</span></h2>
      <div className="columns-2 gap-3 md:columns-3">
        {GALERIA.map((m, i) => (
          <div key={m.tipo === 'foto' ? m.src : m.id} className={`mb-3 break-inside-avoid ${m.tipo === 'youtube' ? '[column-span:all]' : ''}`} data-revelar style={{ '--atraso': `${(i % 3) * 0.12}s` } as React.CSSProperties}>
            {m.tipo === 'youtube' ? (
              <Video id={m.id} titulo={m.titulo} />
            ) : (
              <button type="button" className="foto block w-full cursor-zoom-in" onClick={() => { setIndice(fotos.indexOf(m)); janela.current?.showModal() }}>
                <img src={m.src} alt={m.alt} loading="lazy" className="w-full" />
              </button>
            )}
          </div>
        ))}
      </div>

      <dialog
        ref={janela}
        aria-label="Foto ampliada"
        onClick={e => e.target === e.currentTarget && janela.current?.close()}
        onKeyDown={e => (e.key === 'ArrowRight' ? passar(1) : e.key === 'ArrowLeft' && passar(-1))}
        onTouchStart={e => (toque.current = e.touches[0].clientX)}
        onTouchEnd={e => {
          const d = e.changedTouches[0].clientX - toque.current
          if (Math.abs(d) > 50) passar(d < 0 ? 1 : -1)
        }}
        className="m-auto max-h-[94dvh] max-w-[94vw] overflow-hidden rounded-2xl bg-preto text-branco backdrop:bg-preto/90 backdrop:backdrop-blur-sm"
      >
        {aberta && (
          <div className="relative">
            <img key={aberta.src} src={aberta.src} alt={aberta.alt} className="entrada max-h-[82dvh] min-w-64 object-contain" />
            <button type="button" aria-label="Foto anterior" onClick={() => passar(-1)} className="seta left-2">‹</button>
            <button type="button" aria-label="Próxima foto" onClick={() => passar(1)} className="seta right-2">›</button>
            <p aria-live="polite" className="absolute left-3 top-3 rounded-full bg-preto/70 px-3 py-1 text-sm">{indice! + 1} de {fotos.length}</p>
          </div>
        )}
        <button type="button" onClick={() => janela.current?.close()} className="botao-contorno w-full">Fechar</button>
      </dialog>
    </section>
  )
}

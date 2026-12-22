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
  const [aberta, setAberta] = useState<Extract<Midia, { tipo: 'foto' }> | null>(null)

  return (
    <section id="galeria" className="secao">
      <h2 className="titulo" data-revelar>Na <span className="degrade">pista</span></h2>
      <div className="columns-2 gap-3 md:columns-3">
        {GALERIA.map((m, i) => (
          <div key={m.tipo === 'foto' ? m.src : m.id} className={`mb-3 break-inside-avoid ${m.tipo === 'youtube' ? '[column-span:all]' : ''}`} data-revelar style={{ '--atraso': `${(i % 3) * 0.12}s` } as React.CSSProperties}>
            {m.tipo === 'youtube' ? (
              <Video id={m.id} titulo={m.titulo} />
            ) : (
              <button type="button" className="foto block w-full cursor-zoom-in" onClick={() => { setAberta(m); janela.current?.showModal() }}>
                <img src={m.src} alt={m.alt} loading="lazy" className="w-full" />
              </button>
            )}
          </div>
        ))}
      </div>

      <dialog ref={janela} aria-label="Foto ampliada" onClick={() => janela.current?.close()} className="m-auto max-h-[94dvh] max-w-[94vw] bg-preto text-branco backdrop:bg-preto/90">
        {aberta && <img src={aberta.src} alt={aberta.alt} className="max-h-[82dvh] w-auto" />}
        <button type="button" className="botao-contorno w-full">Fechar</button>
      </dialog>
    </section>
  )
}

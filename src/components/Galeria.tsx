import { useEffect, useRef, useState } from 'react'
import { GALERIA } from '../content/galeria'
import { EVENTOS, type Evento } from '../lib/whatsapp'

function Video({ id, titulo }: { id: string; titulo: string }) {
  const [tocando, setTocando] = useState(false)
  if (tocando)
    return <iframe ref={el => el?.focus()} className="block aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={titulo} allow="autoplay; fullscreen; encrypted-media" />
  return (
    <button type="button" aria-label={`Tocar vídeo: ${titulo}`} onClick={() => setTocando(true)} className="relative block aspect-video w-full cursor-pointer text-left">
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" className="size-full object-cover" />
      <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-noite p-4 font-bold">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>{titulo}
      </span>
    </button>
  )
}

export default function Galeria() {
  const janela = useRef<HTMLDialogElement>(null)
  const origem = useRef<HTMLButtonElement | null>(null)
  const toque = useRef<number | null>(null)
  const [filtro, setFiltro] = useState<Evento | null>(null)
  const [indice, setIndice] = useState<number | null>(null)

  const tipos = EVENTOS.filter(t => GALERIA.some(m => m.evento === t))
  const midias = filtro ? GALERIA.filter(m => m.evento === filtro) : GALERIA
  const fotos = midias.filter(m => m.tipo === 'foto')
  const aberta = indice === null ? null : fotos[indice]
  const passar = (n: number) => setIndice(i => (i === null ? i : (i + n + fotos.length) % fotos.length))
  const fechar = () => janela.current?.close()

  // Trava a rolagem da página enquanto a foto está aberta
  const travada = indice !== null
  useEffect(() => {
    if (!travada) return
    const { style } = document.documentElement
    style.overflow = 'hidden'
    style.scrollbarGutter = 'stable'
    return () => {
      style.overflow = ''
      style.scrollbarGutter = ''
    }
  }, [travada])

  const teclas = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') passar(1)
    else if (e.key === 'ArrowLeft') passar(-1)
    else return
    e.preventDefault()
  }

  return (
    <section id="galeria" className="bloco">
      <div className="miolo">
        <h2 className="titulo">Na pista</h2>
        {tipos.length > 1 && (
          <div role="group" aria-label="Filtrar por tipo de evento" className="mb-8 flex flex-wrap gap-2.5">
            {[null, ...tipos].map(t => (
              <button key={t ?? 'todas'} type="button" aria-pressed={filtro === t} onClick={() => setFiltro(t)} className="botao-linha text-base aria-pressed:bg-branco aria-pressed:text-noite">{t ?? 'Todas'}</button>
            ))}
          </div>
        )}
        <div className="gap-3 sm:columns-2">
          {midias.map(m => (
            <div key={m.tipo === 'foto' ? m.src : m.id} className={`mb-3 break-inside-avoid ${m.tipo === 'youtube' ? '[column-span:all]' : ''}`}>
              {m.tipo === 'youtube' ? (
                <Video id={m.id} titulo={m.titulo} />
              ) : (
                <button
                  type="button"
                  className="foto-abrir"
                  onClick={e => {
                    origem.current = e.currentTarget
                    setIndice(fotos.indexOf(m))
                    janela.current?.showModal()
                  }}
                >
                  <img src={m.src} srcSet={m.menor && m.largura ? `${m.menor} 720w, ${m.src} ${m.largura}w` : undefined} sizes="(max-width: 639px) 100vw, 50vw" alt={m.alt} width={m.largura} height={m.altura} loading="lazy" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <dialog
        ref={janela}
        aria-label="Foto ampliada"
        onClose={() => {
          setIndice(null)
          origem.current?.focus({ preventScroll: true })
        }}
        onKeyDown={teclas}
        onTouchStart={e => (toque.current = e.touches.length > 1 ? null : e.touches[0].clientX)}
        onTouchEnd={e => {
          if (toque.current === null) return
          const d = e.changedTouches[0].clientX - toque.current
          toque.current = null
          if (Math.abs(d) > 50) passar(d < 0 ? 1 : -1)
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-noite p-0 text-branco"
      >
        <div className="flex h-full flex-col">
          <div className="miolo flex h-[72px] shrink-0 items-center justify-between">
            {aberta && <p aria-live="polite">{indice! + 1} de {fotos.length}<span className="sr-only">: {aberta.alt}</span></p>}
            <button type="button" onClick={fechar} className="botao-linha text-base">Fechar</button>
          </div>
          <div className="relative min-h-0 flex-1" onClick={e => e.target === e.currentTarget && fechar()}>
            {aberta && <img key={aberta.src} src={aberta.src} alt={aberta.alt} className="absolute inset-0 m-auto max-h-full max-w-full" />}
            {fotos.length > 1 && (
              <>
                <button type="button" aria-label="Foto anterior" onClick={() => passar(-1)} className="seta left-3"><Seta d="M15 5l-7 7 7 7" /></button>
                <button type="button" aria-label="Próxima foto" onClick={() => passar(1)} className="seta right-3"><Seta d="M9 5l7 7-7 7" /></button>
              </>
            )}
          </div>
          <p aria-hidden className="shrink-0 px-5 py-4 text-center text-base">{aberta?.alt}</p>
        </div>
      </dialog>
    </section>
  )
}

function Seta({ d }: { d: string }) {
  return <svg aria-hidden viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square"><path d={d} /></svg>
}

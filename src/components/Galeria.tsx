import { useEffect, useRef, useState } from 'react'
import { GALERIA, type Midia } from '../content/galeria'

function Video({ id, titulo }: { id: string; titulo: string }) {
  const [tocando, setTocando] = useState(false)
  if (tocando)
    return <iframe ref={el => el?.focus()} className="block aspect-video w-full rounded-2xl" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={titulo} allow="autoplay; fullscreen; encrypted-media" />
  return (
    <button type="button" aria-label={`Tocar vídeo: ${titulo}`} onClick={() => setTocando(true)} className="foto fotos-video block aspect-video w-full cursor-pointer">
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" className="size-full object-cover" />
      <span className="fotos-tocar" aria-hidden>
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
      </span>
      <span className="fotos-video-titulo">{titulo}</span>
    </button>
  )
}

/** Fotos seguidas formam um mosaico; cada vídeo ocupa a largura toda. */
const BLOCOS = GALERIA.reduce<Midia[][]>((blocos, m) => {
  const ultimo = blocos[blocos.length - 1]
  if (m.tipo === 'foto' && ultimo?.[0].tipo === 'foto') ultimo.push(m)
  else blocos.push([m])
  return blocos
}, [])

const BARRAS = [55, 90, 40, 100, 65, 80, 35]

export default function Galeria() {
  const janela = useRef<HTMLDialogElement>(null)
  const tira = useRef<HTMLDivElement>(null)
  const origem = useRef<HTMLButtonElement | null>(null)
  const toque = useRef<number | null>(null)
  const fotos = GALERIA.filter(m => m.tipo === 'foto')
  const [indice, setIndice] = useState<number | null>(null)
  const aberta = indice === null ? null : fotos[indice]
  const varias = fotos.length > 1
  const passar = (n: number) => setIndice(i => (i === null ? i : (i + n + fotos.length) % fotos.length))

  // Trava a rolagem da página enquanto a foto está aberta
  const travada = indice !== null
  useEffect(() => {
    if (!travada) return
    const { style } = document.documentElement
    const antes = { overflow: style.overflow, gutter: style.scrollbarGutter }
    style.overflow = 'hidden'
    style.scrollbarGutter = 'stable'
    return () => {
      style.overflow = antes.overflow
      style.scrollbarGutter = antes.gutter
    }
  }, [travada])

  useEffect(() => {
    if (indice === null) return
    for (const n of [-1, 1]) new Image().src = fotos[(indice + n + fotos.length) % fotos.length].src

    // Rola só a tira de miniaturas, sem mexer na página
    const faixa = tira.current
    const mini = faixa?.querySelectorAll('button')[indice]
    if (!faixa || !mini) return
    if (faixa.contains(document.activeElement)) mini.focus({ preventScroll: true })
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    faixa.scrollTo({ left: mini.offsetLeft - (faixa.clientWidth - mini.offsetWidth) / 2, behavior: reduzir ? 'auto' : 'smooth' })
  }, [indice])

  const fechar = () => janela.current?.close()

  const teclas = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') passar(1)
    else if (e.key === 'ArrowLeft') passar(-1)
    else if (e.key === 'Home') setIndice(0)
    else if (e.key === 'End') setIndice(fotos.length - 1)
    else return
    e.preventDefault()
  }

  return (
    <section id="galeria" className="relative overflow-hidden">
      <div aria-hidden className="fotos-luzes">
        <div className="luz -left-40 top-10 size-[30rem] bg-azul/30" />
        <div className="luz -right-32 bottom-0 size-[26rem] bg-verde/25 [animation-delay:-5s]" />
        <div className="feixe left-[8%] opacity-50" />
        <div className="feixe left-[76%] [animation-delay:-3s] [filter:blur(14px)_hue-rotate(-70deg)]" />
        <div className="fotos-particulas opacity-40" />
      </div>

      <div className="secao relative">
        <div className="mb-10 flex items-end justify-between gap-4" data-revelar>
          <h2 className="titulo !mb-0">Na <span className="degrade">pista</span></h2>
          <div aria-hidden className="equalizador shrink-0">
            {BARRAS.map((altura, i) => <i key={i} style={{ height: `${altura}%`, animationDelay: `${-i * 0.23}s` }} />)}
          </div>
        </div>

        <div className="grid gap-3">
          {BLOCOS.map(bloco => {
            const [primeiro] = bloco
            if (primeiro.tipo === 'youtube')
              return (
                <div key={primeiro.id} data-revelar>
                  <Video id={primeiro.id} titulo={primeiro.titulo} />
                </div>
              )
            return (
              <div key={primeiro.src} className="fotos-mosaico">
                <div className="fotos-grade">
                  {bloco.map((m, i) => m.tipo === 'foto' && (
                    <div key={m.src} data-revelar style={{ '--atraso': `${(i % 4) * 0.1}s` } as React.CSSProperties}>
                      <button
                        type="button"
                        className="foto fotos-tom block size-full cursor-zoom-in"
                        onClick={e => {
                          origem.current = e.currentTarget
                          setIndice(fotos.indexOf(m))
                          janela.current?.showModal()
                        }}
                      >
                        <img src={m.src} alt={m.alt} width={m.largura} height={m.altura} loading="lazy" className="size-full object-cover object-[50%_35%]" />
                        <span className="fotos-legenda" aria-hidden>
                          <span className="fotos-legenda-texto">{m.alt}</span>
                          <span className="fotos-lupa">
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <circle cx="10.5" cy="10.5" r="6.5" />
                              <path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6" />
                            </svg>
                          </span>
                        </span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <dialog
        ref={janela}
        aria-label="Foto ampliada"
        onClick={e => e.target === e.currentTarget && fechar()}
        onClose={() => {
          setIndice(null)
          origem.current?.focus({ preventScroll: true })
        }}
        onKeyDown={teclas}
        onTouchStart={e => {
          // Arrastar a tira de miniaturas ou usar dois dedos não troca a foto
          const ignorar = e.touches.length > 1 || tira.current?.contains(e.target as Node)
          toque.current = ignorar ? null : e.touches[0].clientX
        }}
        onTouchEnd={e => {
          if (toque.current === null) return
          const d = e.changedTouches[0].clientX - toque.current
          toque.current = null
          if (Math.abs(d) > 50) passar(d < 0 ? 1 : -1)
        }}
        className="fotos-janela m-auto h-[94dvh] max-h-[60rem] w-[94vw] max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-preto p-0 text-branco backdrop:bg-preto/90 backdrop:backdrop-blur-sm"
      >
        <div className="relative flex h-full flex-col">
          {aberta && <img key={aberta.src} src={aberta.src} alt="" aria-hidden className="fotos-ambiente" />}
          <div className="relative min-h-0 flex-1" onClick={e => e.target === e.currentTarget && fechar()}>
            {aberta && <img key={aberta.src} src={aberta.src} alt={aberta.alt} className="entrada absolute inset-0 m-auto max-h-full max-w-full object-contain" />}
            {varias && (
              <>
                <button type="button" aria-label="Foto anterior" onClick={() => passar(-1)} className="seta left-2">‹</button>
                <button type="button" aria-label="Próxima foto" onClick={() => passar(1)} className="seta right-2">›</button>
              </>
            )}
          </div>

          {aberta && <p aria-hidden className="relative shrink-0 px-4 py-2 text-center text-sm leading-snug">{aberta.alt}</p>}

          {varias && aberta && (
            <div ref={tira} className="fotos-tira">
              <div className="fotos-tira-fila">
                {fotos.map((f, i) => (
                  <button key={f.src} type="button" aria-label={`Ver foto ${i + 1}`} aria-current={i === indice ? 'true' : undefined} onClick={() => setIndice(i)} className="fotos-mini">
                    <img src={f.src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {aberta && (
            <p aria-live="polite" className="absolute left-3 top-3 rounded-full bg-preto/70 px-3 py-1 text-sm">
              {indice! + 1} de {fotos.length}
              <span className="sr-only">: {aberta.alt}</span>
            </p>
          )}
          <button type="button" aria-label="Fechar" onClick={fechar} className="fotos-fechar">
            <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
      </dialog>
    </section>
  )
}

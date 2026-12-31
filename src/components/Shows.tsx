import { SHOWS, type Show } from '../content/shows'
import { seguirMouse } from '../lib/efeitos'
import { formatarData, separarShows } from '../lib/shows'

// o ponto só pulsa nos próximos; os realizados ficam com um anel parado
function Lista({ titulo, shows, futuros }: { titulo: string; shows: Show[]; futuros?: boolean }) {
  if (!shows.length) return null
  return (
    <div className="mb-14 last:mb-0">
      <h2 className="titulo" data-revelar>{titulo}</h2>
      <ul className="palco-linha grid gap-4">
        {shows.map((s, i) => (
          <li key={s.nome + s.data} data-revelar style={{ '--atraso': `${i * 0.08}s` } as React.CSSProperties}>
            <span aria-hidden className={futuros ? 'palco-ponto' : 'secoes-ponto'} />
            <div onMouseMove={seguirMouse} className="vidro secoes-show grid gap-2 p-6 md:grid-cols-[10rem_1fr_minmax(0,18rem)] md:items-center md:gap-8">
              <div aria-hidden className="holofote secoes-holofote" />
              <time dateTime={s.data} className="secoes-data relative justify-self-start font-titulo">{formatarData(s.data)}</time>
              <div className="relative">
                <h3 className="text-lg">{s.nome}</h3>
                <p className="text-cinza">{s.estilo}</p>
              </div>
              <p className="relative flex items-center gap-2 text-cinza md:justify-self-end">
                <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0 text-verde">
                  <path d="M12 21.5c-4.5-4.5-7-8-7-11.5a7 7 0 0 1 14 0c0 3.5-2.5 7-7 11.5z" /><circle cx="12" cy="10" r="2.5" />
                </svg>
                {s.local}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Shows() {
  const { proximos, realizados } = separarShows(SHOWS, new Date())
  return (
    <section id="shows" className="relative overflow-hidden">
      <div aria-hidden className="secoes-luzes">
        <div aria-hidden className="feixe secoes-feixe left-[8%]" />
        <div aria-hidden className="feixe secoes-feixe left-[78%] [animation-delay:-3s] [filter:blur(14px)_hue-rotate(-70deg)]" />
        <div aria-hidden className="luz -left-40 top-1/4 size-96 bg-azul/30" />
        <div aria-hidden className="luz -right-24 bottom-10 size-80 bg-verde/20 [animation-delay:-5s]" />
      </div>
      <div className="secao relative">
        <Lista titulo="Próximos shows" shows={proximos} futuros />
        <Lista titulo="Por onde já passamos" shows={realizados} />
        {!proximos.length && (
          <div data-revelar>
            <div className="secoes-convite flex flex-col items-start gap-5 rounded-2xl p-7 sm:flex-row sm:items-center sm:justify-between md:px-9">
              <p className="font-titulo text-lg leading-snug md:text-xl">A próxima pista pode ser <span className="degrade">a sua</span></p>
              <a href="#agende" className="botao shrink-0">Pedir orçamento</a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

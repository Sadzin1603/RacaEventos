import { SHOWS, type Show } from '../content/shows'
import { formatarData, separarShows } from '../lib/shows'

function Lista({ titulo, shows }: { titulo: string; shows: Show[] }) {
  if (!shows.length) return null
  return (
    <div className="mb-14 last:mb-0">
      <h2 className="titulo" data-revelar>{titulo}</h2>
      <ul className="palco-linha grid gap-4">
        {shows.map(s => (
          <li key={s.nome + s.data} data-revelar>
            <span aria-hidden className="palco-ponto" />
            <div className="vidro grid gap-1 p-6 md:grid-cols-[9rem_1fr_auto] md:items-center md:gap-8">
              <time dateTime={s.data} className="degrade justify-self-start font-titulo">{formatarData(s.data)}</time>
              <div>
                <h3 className="text-lg">{s.nome}</h3>
                <p className="text-cinza">{s.estilo}</p>
              </div>
              <p className="text-cinza">{s.local}</p>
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
    <section id="shows" className="secao">
      <Lista titulo="Próximos shows" shows={proximos} />
      <Lista titulo="Por onde já passamos" shows={realizados} />
    </section>
  )
}

import { SHOWS, type Show } from '../content/shows'
import { useHoje } from '../lib/efeitos'
import { formatarData, separarShows } from '../lib/shows'

function Lista({ titulo, shows }: { titulo: string; shows: Show[] }) {
  if (!shows.length) return null
  return (
    <div className="mb-20 last:mb-0">
      <h2 className="titulo">{titulo}</h2>
      <ul className="border-b border-branco">
        {shows.map(s => (
          <li key={s.nome + s.data} className="show">
            <time dateTime={s.data}>{formatarData(s.data)}</time>
            <div>
              <h3 className="text-[clamp(1.6rem,3vw,2.5rem)]">{s.nome}</h3>
              <p className="mt-1">{s.estilo}</p>
            </div>
            <p>{s.local}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Shows() {
  const { proximos, realizados } = separarShows(SHOWS, useHoje())
  return (
    <section id="shows" className="bloco bg-azul">
      <div className="miolo">
        <Lista titulo="Próximos shows" shows={proximos} />
        <Lista titulo="Onde a gente já tocou" shows={realizados} />
      </div>
    </section>
  )
}

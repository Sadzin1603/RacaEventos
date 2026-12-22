import { SHOWS, type Show } from '../content/shows'
import { formatarData, separarShows } from '../lib/shows'

function Lista({ titulo, shows }: { titulo: string; shows: Show[] }) {
  if (!shows.length) return null
  return (
    <div className="mb-14 last:mb-0">
      <h2 className="titulo">{titulo}</h2>
      <ul className="divide-y divide-linha border-y border-linha">
        {shows.map(s => (
          <li key={s.nome + s.data} className="grid gap-1 py-6 md:grid-cols-[9rem_1fr_auto] md:items-baseline md:gap-8">
            <time dateTime={s.data} className="font-medium text-verde">{formatarData(s.data)}</time>
            <div>
              <h3 className="text-lg">{s.nome}</h3>
              <p className="text-cinza">{s.estilo}</p>
            </div>
            <p className="text-cinza">{s.local}</p>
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

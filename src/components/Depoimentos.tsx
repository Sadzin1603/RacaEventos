import { DEPOIMENTOS } from '../content/depoimentos'

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="bloco">
      <div className="miolo">
        <h2 className="titulo">Quem já contratou</h2>
        <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
          {DEPOIMENTOS.map(d => (
            <figure key={d.nome + d.frase}>
              <blockquote className="text-2xl leading-snug break-words">“{d.frase}”</blockquote>
              <figcaption className="mt-4 text-nevoa">{d.nome}, {d.evento}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

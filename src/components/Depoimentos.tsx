import { DEPOIMENTOS } from '../content/depoimentos'

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="secao">
      <h2 className="titulo">Quem já contratou</h2>
      <div className="grid gap-10 md:grid-cols-2">
        {DEPOIMENTOS.map(d => (
          <figure key={d.nome + d.frase} className="border-t border-linha pt-6">
            <blockquote className="text-xl leading-relaxed">“{d.frase}”</blockquote>
            <figcaption className="mt-4 text-cinza">{d.nome}, {d.evento}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

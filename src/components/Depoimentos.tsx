import { DEPOIMENTOS } from '../content/depoimentos'
import { seguirMouse } from '../lib/efeitos'

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="relative overflow-hidden" onMouseMove={seguirMouse}>
      <div aria-hidden className="fotos-luzes">
        <div className="luz left-[-10%] top-[20%] size-64 bg-azul/40" />
        <div className="luz right-[5%] bottom-[20%] size-56 bg-verde/30 [animation-delay:-5s]" />
        <div className="holofote" />
      </div>
      <div className="secao relative">
        <h2 className="titulo" data-revelar>Quem já <span className="degrade">contratou</span></h2>
        <div aria-hidden className="equalizador -mt-6 mb-10">
          {[0, 1, 2, 3, 4, 5, 6].map(i => <i key={i} style={{ animationDelay: `${-((i * 4) % 7) / 8}s` }} />)}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {DEPOIMENTOS.map((d, i) => (
            <div key={d.nome + d.frase} data-revelar style={{ '--atraso': `${(i % 2) * 0.12}s` } as React.CSSProperties}>
              <figure className="vidro h-full p-6 md:p-8">
                <span aria-hidden className="degrade font-titulo text-5xl leading-none">“</span>
                <blockquote className="mt-2 text-xl leading-relaxed break-words">{d.frase}</blockquote>
                <figcaption className="mt-4 text-cinza">{d.nome}, {d.evento}</figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

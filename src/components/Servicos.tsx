import { seguirMouse } from '../lib/efeitos'

const SERVICOS = [
  ['Casamentos', 'Da cerimônia ao after, trilha personalizada que acompanha cada momento do seu grande dia.'],
  ['Eventos corporativos', 'A atmosfera certa para confraternizações, lançamentos de produto e festas institucionais.'],
  ['Festas privadas', 'Sets construídos para a sua pista, com leitura de público e energia constante do início ao fim.'],
  ['Open format', 'House, pop, funk, eletrônico e tudo que o momento pedir.'],
]

const EQUIPAMENTOS = [
  ['Mixagem digital', 'Pioneer CDJ e DJM'],
  ['Som', 'Sistemas PA profissionais'],
  ['Iluminação', 'Moving heads e LED'],
  ['Backup', 'Equipamento reserva'],
]

export default function Servicos() {
  return (
    <section id="servicos" className="secao">
      <h2 className="titulo" data-revelar>Onde a gente <span className="degrade">toca</span></h2>
      <div className="grid gap-5 md:grid-cols-2">
        {SERVICOS.map(([nome, texto], i) => (
          <div key={nome} data-revelar style={{ '--atraso': `${(i % 2) * 0.15}s` } as React.CSSProperties}>
            <div onMouseMove={seguirMouse} className="vidro h-full p-7 md:p-9">
              <div aria-hidden className="holofote opacity-60" />
              <div aria-hidden className="equalizador mb-6 h-7!">
                {[0, 1, 2, 3, 4].map(n => <i key={n} style={{ animationDelay: `-${n * 210 + i * 90}ms` }} />)}
              </div>
              <h3 className="mb-3 text-xl">{nome}</h3>
              <p className="max-w-prose leading-relaxed text-white/70">{texto}</p>
            </div>
          </div>
        ))}
      </div>
      <h3 className="mb-6 mt-16 text-lg" data-revelar>O equipamento vai junto</h3>
      <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {EQUIPAMENTOS.map(([nome, texto], i) => (
          <li key={nome} data-revelar style={{ '--atraso': `${i * 0.1}s` } as React.CSSProperties}>
            <div className="vidro h-full p-5">
              <p className="degrade inline-block font-bold">{nome}</p>
              <p className="text-white/70">{texto}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

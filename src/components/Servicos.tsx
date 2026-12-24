import { seguirMouse } from '../lib/efeitos'
import { escolherEvento, type Evento } from '../lib/whatsapp'

// o terceiro item é o tipo de evento do formulário; open format é estilo, não tem
const SERVICOS: [string, string, Evento?][] = [
  ['Casamentos', 'Da cerimônia ao after, trilha personalizada que acompanha cada momento do seu grande dia.', 'Casamento'],
  ['Eventos corporativos', 'A atmosfera certa para confraternizações, lançamentos de produto e festas institucionais.', 'Evento corporativo'],
  ['Festas privadas', 'Sets construídos para a sua pista, com leitura de público e energia constante do início ao fim.', 'Festa privada'],
  ['Open format', 'House, tech house, trance, pop, funk e tudo que o momento pedir.'],
]

const EQUIPAMENTOS = [
  ['Mixagem digital', 'Controladora Pioneer DJ'],
  ['Som', 'Sistemas PA profissionais'],
  ['Iluminação', 'Moving heads e LED DMX, para ambientes internos e externos'],
  ['Backup', 'Equipamento reserva'],
]

export default function Servicos() {
  return (
    <section id="servicos" className="secao">
      <h2 className="titulo" data-revelar>Onde a gente <span className="degrade">toca</span></h2>
      <div className="grid gap-5 md:grid-cols-2">
        {SERVICOS.map(([nome, texto, evento], i) => (
          <div key={nome} data-revelar style={{ '--atraso': `${(i % 2) * 0.15}s` } as React.CSSProperties}>
            <div onMouseMove={seguirMouse} className="vidro flex h-full flex-col p-7 md:p-9">
              <div aria-hidden className="holofote opacity-60" />
              <div aria-hidden className="equalizador mb-6 h-7!">
                {[0, 1, 2, 3, 4].map(n => <i key={n} style={{ animationDelay: `-${n * 210 + i * 90}ms` }} />)}
              </div>
              <h3 className="mb-3 text-xl">{nome}</h3>
              <p className="max-w-prose leading-relaxed text-white/70">{texto}</p>
              {evento && (
                <div className="mt-auto pt-6">
                  <a href="#agende" onClick={() => escolherEvento(evento)} className="botao-contorno conv-pedir relative gap-2 px-5 py-2 text-center text-sm">
                    Pedir orçamento para {evento.toLowerCase()}
                    <span aria-hidden className="conv-pedir-seta">→</span>
                  </a>
                </div>
              )}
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

import { seguirMouse } from '../lib/efeitos'
import { escolherEvento, type Evento } from '../lib/whatsapp'

// traços desenhados à mão, todos em caixa 24x24
const ICONES = {
  aliancas: <><circle cx="9" cy="14.5" r="6" /><circle cx="15" cy="14.5" r="6" /><path d="M13 3.5h4l1.5 2L15 8.5l-3.5-3z" /></>,
  predios: <><path d="M3 21h18M5 21V5.500L13 3v18M13 9l6 2v10" /><path d="M8 8h2M8 12h2M8 16h2M16 14.500v.01M16 17.500v.01" /></>,
  tacas: <><path d="M3.500 6l6-1.500 1.200 4.800a3.100 3.100 0 0 1-6 1.500zM7.700 12.800L9.500 20M7 20.700l5-1.200" /><path d="M20.500 6l-6-1.500-1.200 4.800a3.100 3.100 0 0 0 6 1.500zM16.300 12.800L14.500 20M17 20.700l-5-1.200M12 2v1.500" /></>,
  disco: <><circle cx="11" cy="13" r="8.500" /><circle cx="11" cy="13" r="2.500" /><path d="M5.500 13A5.500 5.500 0 0 1 11 7.500M21 3v6.500l-3.500 4" /></>,
  mesa: <><path d="M6 3v18M12 3v18M18 3v18" /><path d="M4 15h4M10 8h4M16 13h4" /></>,
  caixa: <><rect x="5" y="2.500" width="14" height="19" rx="2" /><circle cx="12" cy="15" r="3.500" /><circle cx="12" cy="7" r="1.500" /></>,
  luz: <><path d="M8 3h8M12 3v3M7.500 12a4.500 4.500 0 0 1 9 0zM9.500 12v1h5v-1" /><path d="M9 16l-3 5M12 16.500V21M15 16l3 5" /></>,
  reserva: <><path d="M12 2.500l8 3v6c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10v-6z" /><path d="M8.500 12l2.500 2.500 4.500-5" /></>,
}

function Icone({ nome, className }: { nome: keyof typeof ICONES; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {ICONES[nome]}
    </svg>
  )
}

// open format é estilo, não tem tipo de evento no formulário
const SERVICOS: { nome: string; texto: string; icone: keyof typeof ICONES; cor: string; evento?: Evento }[] = [
  { nome: 'Casamentos', texto: 'Da cerimônia ao after, trilha personalizada que acompanha cada momento do seu grande dia.', icone: 'aliancas', cor: '#a78bfa', evento: 'Casamento' },
  { nome: 'Eventos corporativos', texto: 'A atmosfera certa para confraternizações, lançamentos de produto e festas institucionais.', icone: 'predios', cor: '#22d3ee', evento: 'Evento corporativo' },
  { nome: 'Festas privadas', texto: 'Sets construídos para a sua pista, com leitura de público e energia constante do início ao fim.', icone: 'tacas', cor: '#16c784', evento: 'Festa privada' },
  { nome: 'Open format', texto: 'House, tech house, trance, pop, funk e tudo que o momento pedir.', icone: 'disco', cor: '#6e86ff' },
]

const EQUIPAMENTOS: [string, string, keyof typeof ICONES][] = [
  ['Mixagem digital', 'Controladora Pioneer DJ', 'mesa'],
  ['Som', 'Sistemas PA profissionais', 'caixa'],
  ['Iluminação', 'Moving heads e LED DMX, para ambientes internos e externos', 'luz'],
  ['Backup', 'Equipamento reserva', 'reserva'],
]

export default function Servicos() {
  return (
    <section id="servicos" className="secao">
      <h2 className="titulo" data-revelar>Onde a gente <span className="degrade">toca</span></h2>
      <div className="grid gap-5 md:grid-cols-2">
        {SERVICOS.map(({ nome, texto, icone, cor, evento }, i) => (
          <div key={nome} data-revelar style={{ '--atraso': `${(i % 2) * 0.15}s` } as React.CSSProperties}>
            <div onMouseMove={seguirMouse} className="vidro secoes-cartao flex h-full flex-col p-7 md:p-9" style={{ '--cor': cor } as React.CSSProperties}>
              <div aria-hidden className="holofote secoes-holofote" />
              <Icone nome={icone} className="secoes-marca" />
              <div className="relative mb-6 flex items-end gap-4">
                <span className="secoes-selo"><Icone nome={icone} className="size-8" /></span>
                <div aria-hidden className="equalizador h-7!">
                  {[0, 1, 2, 3, 4].map(n => <i key={n} style={{ animationDelay: `-${n * 210 + i * 340}ms`, animationDuration: `${0.75 + i * 0.12}s` }} />)}
                </div>
              </div>
              <h3 className="relative mb-3 text-xl">{nome}</h3>
              <p className="relative max-w-prose leading-relaxed text-white/75">{texto}</p>
              <div className="relative mt-auto pt-6">
                <a href="#agende" onClick={() => evento && escolherEvento(evento)} className="botao-contorno secoes-pedir conv-pedir gap-2 px-5 py-2 text-center text-sm">
                  {evento ? `Pedir orçamento para ${evento.toLowerCase()}` : 'Pedir orçamento'}
                  <span aria-hidden className="conv-pedir-seta">→</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      <h3 className="mb-6 mt-16 text-lg" data-revelar>O equipamento vai junto</h3>
      <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {EQUIPAMENTOS.map(([nome, texto, icone], i) => (
          <li key={nome} data-revelar style={{ '--atraso': `${i * 0.1}s` } as React.CSSProperties}>
            <div className="vidro secoes-equipamento flex h-full items-start gap-4 p-5 md:flex-col">
              <span className="secoes-selo secoes-selo-menor"><Icone nome={icone} className="size-6" /></span>
              <div>
                <p className="degrade inline-block font-bold">{nome}</p>
                <p className="text-white/70">{texto}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

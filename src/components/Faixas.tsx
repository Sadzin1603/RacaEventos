const ITENS = ['Casamentos', 'Eventos corporativos', 'Festas privadas', 'Open format', 'São Paulo e região']

function Faixa({ classe, reversa }: { classe: string; reversa?: boolean }) {
  return (
    <div className={`overflow-hidden py-3 ${classe}`}>
      <div className="letreiro" style={reversa ? { animationDirection: 'reverse' } : undefined}>
        {/* duas cópias iguais para o laço não ter emenda */}
        {[0, 1].map(copia => (
          <ul key={copia} aria-hidden={copia === 1 || reversa} className="flex">
            {[...ITENS, ...ITENS].map((item, i) => (
              <li key={i} className="flex items-center gap-8 whitespace-nowrap pr-8 font-titulo text-sm md:text-lg">
                {item}<span aria-hidden className="size-2 rounded-full bg-current" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

/** Duas faixas cruzadas, correndo em sentidos opostos. */
export default function Faixas() {
  return (
    <div className="relative z-10 -mt-2 overflow-hidden py-8">
      <Faixa classe="-rotate-2 scale-105 bg-linear-to-r from-azul via-[#0a8fc4] to-[#0c9c6a]" />
      <Faixa classe="-mt-3 rotate-1 scale-105 border-y border-white/15 bg-preto text-white/60" reversa />
    </div>
  )
}

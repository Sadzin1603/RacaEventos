const ITENS = ['Casamentos', 'Eventos corporativos', 'Festas privadas', 'Open format', 'São Paulo e região']

function Faixa({ classe, reversa }: { classe: string; reversa?: boolean }) {
  return (
    <div className={`secoes-faixa py-3 ${classe}`}>
      <div className="letreiro" style={reversa ? { animationDirection: 'reverse' } : undefined}>
        {/* duas cópias iguais para o laço não ter emenda */}
        {[0, 1].map(copia => (
          <ul key={copia} aria-hidden={copia === 1 || reversa} className="flex">
            {[...ITENS, ...ITENS].map((item, i) => (
              <li key={i} className="flex items-center gap-8 whitespace-nowrap pr-8 font-titulo text-sm md:text-lg">
                {item}
                <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="secoes-estrela size-4">
                  <path d="M12 0c1 7.5 4.5 11 12 12-7.5 1-11 4.5-12 12-1-7.5-4.5-11-12-12C7.5 11 11 7.5 12 0z" />
                </svg>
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
      <Faixa classe="secoes-faixa-cor -rotate-[1.5deg] scale-105" />
      <Faixa classe="secoes-faixa-escura rotate-1 scale-105 border-y border-white/15 bg-preto text-white/70" reversa />
    </div>
  )
}

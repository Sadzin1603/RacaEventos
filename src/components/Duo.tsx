import { inclinarCartao, seguirMouse, soltarCartao } from '../lib/efeitos'
import cleo from '../assets/cleo2.jpg'
import ruzao from '../assets/raul2.jpg'

const DJS = [
  {
    nome: 'DJ Cleo',
    foto: cleo,
    instagram: 'djcleoosilva',
    frase: 'A base da pista',
    cor: 'var(--color-azul)',
    texto: 'Sets em evolução constante, construídos com sensibilidade para o público. É a fundação que sustenta cada momento da noite.',
  },
  {
    nome: 'DJ Ruh',
    foto: ruzao,
    instagram: 'eai.djruh',
    frase: 'O pico de intensidade',
    cor: 'var(--color-verde)',
    texto: 'Mixagem precisa e leitura de pista, conduzindo o momento de maior energia com domínio técnico e instinto.',
  },
]

/** Inclinação e reflexo de luz acompanham o mouse. */
function mover(e: React.PointerEvent<HTMLElement>) {
  inclinarCartao(e)
  if (e.pointerType === 'mouse') seguirMouse(e)
}

export default function Duo() {
  return (
    <section id="sobre" className="secao">
      <h2 className="titulo" data-revelar>Dois DJs, <span className="degrade">uma pista só</span></h2>
      <p className="-mt-6 mb-10 text-lg text-cinza">Juntos desde 2023.</p>
      <div className="grid gap-10 md:grid-cols-2 md:gap-6">
        {DJS.map(dj => (
          <div key={dj.nome} className="fotos-halo" style={{ '--cor': dj.cor } as React.CSSProperties} data-revelar>
            <article onPointerMove={mover} onPointerLeave={soltarCartao} className="foto inclina fotos-tom fotos-dj aspect-[3/4]">
              <img src={dj.foto} alt={`${dj.nome} tocando`} loading="lazy" className="size-full object-cover object-top" />
              <div className="absolute inset-0 z-10 flex flex-col justify-end bg-linear-to-t from-preto from-10% via-preto/70 via-45% to-transparent to-75% p-6 md:p-8">
                <h3 className="text-2xl md:text-3xl">{dj.nome}</h3>
                <p className="degrade mt-2 self-start font-bold">{dj.frase}</p>
                <p className="mt-2 max-w-prose leading-relaxed text-white/85">{dj.texto}</p>
                <a href={`https://instagram.com/${dj.instagram}`} target="_blank" rel="noopener noreferrer" className="fotos-insta mt-4 self-start">
                  <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" stroke="none" />
                  </svg>
                  <span className="sr-only">Instagram </span>@{dj.instagram}
                </a>
              </div>
              <span aria-hidden className="fotos-brilho" />
              <span aria-hidden className="fotos-borda" />
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}

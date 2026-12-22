import cleo from '../assets/cleo2.jpg'
import ruzao from '../assets/raul2.jpg'

const DJS = [
  {
    nome: 'DJ Cleo',
    foto: cleo,
    instagram: 'djcleoosilva',
    frase: 'A base da pista',
    texto: 'Sets em evolução constante, construídos com sensibilidade para o público. É a fundação que sustenta cada momento da noite.',
  },
  {
    nome: 'DJ Ruzão',
    foto: ruzao,
    instagram: 'ruzao_dj',
    frase: 'O pico de intensidade',
    texto: 'Mixagem precisa e leitura de pista, conduzindo o momento de maior energia com domínio técnico e instinto.',
  },
]

export default function Duo() {
  return (
    <section id="sobre" className="secao">
      <h2 className="titulo">Dois DJs, uma pista só</h2>
      <p className="-mt-6 mb-10 text-lg text-cinza">Juntos desde 2023. Raça nos une na pista.</p>
      <div className="grid gap-10 md:grid-cols-2 md:gap-6">
        {DJS.map(dj => (
          <article key={dj.nome}>
            <img src={dj.foto} alt={`${dj.nome} tocando`} loading="lazy" className="aspect-[4/5] w-full object-cover object-top" />
            <h3 className="mt-5 text-xl">{dj.nome}</h3>
            <p className="mt-2 font-medium">{dj.frase}</p>
            <p className="mt-2 max-w-prose leading-relaxed text-cinza">{dj.texto}</p>
            <a href={`https://instagram.com/${dj.instagram}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block underline underline-offset-4">@{dj.instagram}</a>
          </article>
        ))}
      </div>
    </section>
  )
}

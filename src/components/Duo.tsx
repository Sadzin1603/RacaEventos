import cleo720 from '../assets/cleo-720.webp'
import cleo from '../assets/cleo-968.webp'
import ruh720 from '../assets/ruh-720.webp'
import ruh from '../assets/ruh-862.webp'

// As frases são deles, do Instagram. Não invente: peça uma nova quando quiser trocar.
const DJS = [
  { nome: 'Cleo', foto: cleo, menor: cleo720, largura: 968, altura: 1290, instagram: 'djcleoosilva', frase: 'Minha história é batida, esforço e evolução.' },
  { nome: 'Ruh', foto: ruh, menor: ruh720, largura: 862, altura: 1149, instagram: 'eai.djruh', frase: 'É o DJ Ruh. Open format.' },
]

export default function Duo() {
  return (
    <section id="sobre" className="bloco bg-verde text-noite">
      <div className="miolo grid gap-x-8 gap-y-12 md:grid-cols-12">
        <h2 className="titulo mb-0! md:col-span-12 lg:col-span-4">Dois DJs, juntos desde 2023</h2>
        {DJS.map((dj, i) => (
          <article key={dj.nome} className={`md:col-span-6 lg:col-span-4 ${i ? 'lg:mt-24' : ''}`}>
            <img src={dj.foto} srcSet={`${dj.menor} 720w, ${dj.foto} ${dj.largura}w`} sizes="(max-width: 767px) calc(100vw - 2.5rem), 33vw" width={dj.largura} height={dj.altura} loading="lazy" alt={`DJ ${dj.nome} tocando`} className="h-auto w-full" />
            <h3 className="mt-5 text-4xl">{dj.nome}</h3>
            <blockquote className="mt-2 text-xl">“{dj.frase}”</blockquote>
            <a href={`https://instagram.com/${dj.instagram}`} target="_blank" rel="noopener noreferrer" className="link"><span className="sr-only">Instagram </span>@{dj.instagram}</a>
          </article>
        ))}
      </div>
    </section>
  )
}

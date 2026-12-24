import mesa800 from '../assets/mesa-800.webp'
import mesa from '../assets/mesa-1500.webp'

const EQUIPAMENTO = ['Controladora Pioneer DJ', 'Caixas de som (PA)', 'Moving heads e luz de LED, para dentro ou fora', 'Equipamento reserva']

export default function Som() {
  return (
    <section id="som" className="grid items-stretch bg-pano lg:grid-cols-2">
      <img src={mesa} srcSet={`${mesa800} 800w, ${mesa} 1500w`} sizes="(max-width: 1023px) 100vw, 50vw" width={1500} height={1000} loading="lazy" alt="Mãos do Cleo na controladora Pioneer DJ" className="aspect-3/2 size-full object-cover lg:aspect-auto" />
      <div className="px-5 py-16 md:px-12 lg:py-28 lg:pr-[max(1.25rem,calc((100vw-80rem)/2))]">
        <h2 className="titulo mb-6!">O som segue a pista</h2>
        <p className="max-w-[34em] text-xl">House, tech house, trance, pop e funk, na mesma noite se a festa pedir. Mande antes as músicas que não podem faltar.</p>
        <h3 className="mt-12 mb-4 text-xl">O que vai junto</h3>
        <ul className="max-w-[34em]">
          {EQUIPAMENTO.map(e => <li key={e} className="border-t border-branco/40 py-3">{e}</li>)}
        </ul>
      </div>
    </section>
  )
}

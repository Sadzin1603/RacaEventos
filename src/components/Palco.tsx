import foto from '../assets/dupla2.jpg'

const BARRAS = Array.from({ length: 48 }, (_, i) => i)

/** Faixa de largura total: a foto anda mais devagar que a página. */
export default function Palco() {
  return (
    <div className="relative flex h-[70svh] min-h-96 items-center justify-center overflow-hidden">
      <img src={foto} alt="" loading="lazy" className="absolute -top-[15%] h-[130%] w-full object-cover object-[center_40%] [animation:paralaxe_linear_both] [animation-timeline:view()]" />
      <div className="absolute inset-0 bg-preto/55" />
      <div aria-hidden className="fotos-fumaca" />
      <div aria-hidden className="feixe left-[15%]" />
      <div aria-hidden className="feixe left-[70%] [animation-delay:-3s] [filter:blur(14px)_hue-rotate(-70deg)]" />
      <div aria-hidden className="feixe left-[42%] [animation-delay:-1.5s] [animation-direction:alternate-reverse] [animation-duration:8s]" />
      <div aria-hidden className="feixe left-[88%] hidden md:block [animation-delay:-4.5s] [animation-duration:7s]" />
      <div aria-hidden className="fotos-chao" />
      <div aria-hidden className="fotos-particulas" />
      <div aria-hidden className="equalizador fotos-horizonte">
        {BARRAS.map(i => (
          <i key={i} className={i % 2 ? 'max-md:hidden' : ''} style={{ height: `${30 + ((i * 37) % 70)}%`, animationDelay: `${-((i * 7) % 11) / 10}s` }} />
        ))}
      </div>
      <p className="relative px-5 text-center font-titulo text-3xl leading-snug [text-shadow:0_2px_24px_rgb(0_0_0/.8)] md:text-6xl" data-revelar>
        Raça nos une<br /><span className="degrade [text-shadow:none]">na pista</span>
      </p>
    </div>
  )
}

import foto from '../assets/dupla2.jpg'

/** Faixa de largura total: a foto anda mais devagar que a página. */
export default function Palco() {
  return (
    <div className="relative flex h-[70svh] min-h-96 items-center justify-center overflow-hidden">
      <img src={foto} alt="" loading="lazy" className="absolute -top-[15%] h-[130%] w-full object-cover object-[center_40%] [animation:paralaxe_linear_both] [animation-timeline:view()]" />
      <div className="absolute inset-0 bg-preto/55" />
      <div aria-hidden className="feixe left-[15%]" />
      <div aria-hidden className="feixe left-[70%] [animation-delay:-3s] [filter:blur(14px)_hue-rotate(-70deg)]" />
      <p className="relative px-5 text-center font-titulo text-3xl leading-snug md:text-6xl" data-revelar>
        Raça nos une<br /><span className="degrade">na pista</span>
      </p>
    </div>
  )
}

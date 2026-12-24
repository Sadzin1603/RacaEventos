import logo from '../assets/Logo.png'
import { INSTAGRAMS } from '../content/site'
import Lente from './Lente'

export default function Rodape() {
  return (
    <footer>
      {/* despedida: o formulário vem logo acima, então aqui é só voltar ao topo */}
      <div className="relative overflow-hidden pt-14 text-center">
        <div aria-hidden className="luz -left-24 top-0 size-72 bg-azul/40" />
        <div aria-hidden className="luz -right-24 bottom-0 size-72 bg-verde/30 [animation-delay:-5s]" />
        <div className="relative flex flex-col items-center gap-6 px-5" data-revelar>
          <h2 className="text-xl leading-snug md:text-3xl">A gente se vê <span className="degrade">na pista</span></h2>
          <a href="#inicio" className="botao-contorno gap-2">
            Voltar ao topo
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </a>
        </div>
        <p aria-hidden className="marca-rodape relative overflow-hidden pt-10">RACA</p>
      </div>
      <Lente />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 pt-10 pb-28 md:px-8 md:pb-10">
        <img src={logo} alt="RACA Eventos" className="h-9 w-auto" />
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {INSTAGRAMS.map(i => (
            <li key={i}><a href={`https://instagram.com/${i}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-cinza hover:text-branco">@{i}</a></li>
          ))}
        </ul>
        <p className="w-full text-sm text-cinza">© {new Date().getFullYear()} Raça Eventos, São Paulo</p>
      </div>
    </footer>
  )
}

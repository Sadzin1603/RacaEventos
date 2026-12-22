import logo from '../assets/Logo.png'
import { INSTAGRAMS } from '../content/site'
import Lente from './Lente'

export default function Rodape() {
  return (
    <footer>
      <p aria-hidden className="marca-rodape overflow-hidden pt-10">RACA</p>
      <Lente />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 pt-10 pb-28 md:px-8 md:pb-10">
        <img src={logo} alt="RACA Eventos" className="h-9 w-auto" />
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {INSTAGRAMS.map(i => (
            <li key={i}><a href={`https://instagram.com/${i}`} target="_blank" rel="noopener noreferrer" className="text-cinza hover:text-branco">@{i}</a></li>
          ))}
        </ul>
        <p className="w-full text-sm text-cinza">© {new Date().getFullYear()} Raça Eventos, São Paulo</p>
      </div>
    </footer>
  )
}

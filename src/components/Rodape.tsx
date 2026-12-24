import logo from '../assets/logo.webp'
import { INSTAGRAMS } from '../content/site'
import { useHoje } from '../lib/efeitos'
import { LINK_CONVERSA } from '../lib/whatsapp'

export default function Rodape() {
  return (
    <footer className="miolo flex flex-wrap items-center justify-between gap-x-10 gap-y-6 py-14">
      <img src={logo} alt="RACA Eventos" width={264} height={112} loading="lazy" className="h-12 w-auto" />
      <ul className="flex flex-wrap gap-x-7 text-base">
        <li><a href={LINK_CONVERSA} target="_blank" rel="noopener noreferrer" className="link">WhatsApp</a></li>
        {INSTAGRAMS.map(i => <li key={i}><a href={`https://instagram.com/${i}`} target="_blank" rel="noopener noreferrer" className="link">@{i}</a></li>)}
      </ul>
      <p className="w-full text-base text-nevoa">© {useHoje().slice(0, 4)} RACA Eventos, São Paulo</p>
    </footer>
  )
}

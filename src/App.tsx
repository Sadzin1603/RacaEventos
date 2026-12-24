import Abertura from './components/Abertura'
import Cabecalho from './components/Cabecalho'
import Depoimentos from './components/Depoimentos'
import Duo from './components/Duo'
import Festas from './components/Festas'
import Galeria from './components/Galeria'
import Orcamento from './components/Orcamento'
import OucaUmSet from './components/OucaUmSet'
import Rodape from './components/Rodape'
import Shows from './components/Shows'
import Som from './components/Som'
import { DEPOIMENTOS } from './content/depoimentos'
import { GALERIA } from './content/galeria'
import { SHOWS } from './content/shows'
import { SET } from './content/site'

export default function App() {
  // O menu só aponta para seções que existem
  const links = [
    { id: 'festas', texto: 'Festas' },
    { id: 'som', texto: 'O som' },
    { id: 'sobre', texto: 'O duo' },
    GALERIA.length && { id: 'galeria', texto: 'Fotos' },
    SHOWS.length && { id: 'shows', texto: 'Shows' },
    DEPOIMENTOS.length && { id: 'depoimentos', texto: 'Depoimentos' },
    SET && { id: 'set', texto: 'Ouça' },
  ].filter(l => !!l)

  return (
    <>
      <Cabecalho links={links} />
      <main>
        <Abertura />
        <Festas />
        <Som />
        <Duo />
        {GALERIA.length > 0 && <Galeria />}
        {SHOWS.length > 0 && <Shows />}
        {DEPOIMENTOS.length > 0 && <Depoimentos />}
        {SET && <OucaUmSet set={SET} />}
        <Orcamento />
      </main>
      <Rodape />
    </>
  )
}

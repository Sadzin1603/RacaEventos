import Abertura from './components/Abertura'
import Cabecalho from './components/Cabecalho'
import Depoimentos from './components/Depoimentos'
import Duo from './components/Duo'
import Galeria from './components/Galeria'
import Orcamento from './components/Orcamento'
import OucaUmSet from './components/OucaUmSet'
import Rodape from './components/Rodape'
import Servicos from './components/Servicos'
import Shows from './components/Shows'
import { DEPOIMENTOS } from './content/depoimentos'
import { GALERIA } from './content/galeria'
import { SET } from './content/site'
import { SHOWS } from './content/shows'

export default function App() {
  // O menu só aponta para seções que existem
  const links = [
    GALERIA.length && { id: 'galeria', texto: 'Galeria' },
    { id: 'sobre', texto: 'O duo' },
    SHOWS.length && { id: 'shows', texto: 'Shows' },
    DEPOIMENTOS.length && { id: 'depoimentos', texto: 'Depoimentos' },
    SET && { id: 'set', texto: 'Ouça' },
  ].filter(l => !!l)

  return (
    <>
      <Cabecalho links={links} />
      <main>
        <Abertura />
        {GALERIA.length > 0 && <Galeria />}
        <Duo />
        <Servicos />
        {SHOWS.length > 0 && <Shows />}
        {DEPOIMENTOS.length > 0 && <Depoimentos />}
        {SET && <OucaUmSet set={SET} />}
        <Orcamento />
      </main>
      <Rodape />
    </>
  )
}

import { usePausarForaDaTela, useRevelar } from './lib/efeitos'
import Abertura from './components/Abertura'
import Cabecalho from './components/Cabecalho'
import Faixas from './components/Faixas'
import Palco from './components/Palco'
import Depoimentos from './components/Depoimentos'
import Duo from './components/Duo'
import Galeria from './components/Galeria'
import Orcamento from './components/Orcamento'
import OucaUmSet from './components/OucaUmSet'
import Rodape from './components/Rodape'
import Servicos from './components/Servicos'
import Shows from './components/Shows'
import Zap from './components/Zap'
import { DEPOIMENTOS } from './content/depoimentos'
import { GALERIA } from './content/galeria'
import { SET } from './content/site'
import { SHOWS } from './content/shows'

export default function App() {
  useRevelar()
  usePausarForaDaTela()
  // O menu só aponta para seções que existem
  const links = [
    GALERIA.length && { id: 'galeria', texto: 'Galeria' },
    { id: 'sobre', texto: 'O duo' },
    { id: 'servicos', texto: 'Serviços' },
    SHOWS.length && { id: 'shows', texto: 'Shows' },
    DEPOIMENTOS.length && { id: 'depoimentos', texto: 'Depoimentos' },
    SET && { id: 'set', texto: 'Ouça' },
  ].filter(l => !!l)

  return (
    <>
      {/* primeiro Tab da página: pula o menu */}
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed! focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-azul focus:px-5! focus:py-3!">Pular para o conteúdo</a>
      <Cabecalho links={links} />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Abertura />
        <Faixas />
        {GALERIA.length > 0 && <Galeria />}
        <Duo />
        <Palco />
        <Servicos />
        {SHOWS.length > 0 && <Shows />}
        {DEPOIMENTOS.length > 0 && <Depoimentos />}
        {SET && <OucaUmSet set={SET} />}
        <Orcamento />
      </main>
      <Rodape />
      <Zap />
    </>
  )
}

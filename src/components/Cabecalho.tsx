import { useRef } from 'react'
import logo from '../assets/Logo.png'

export type LinkMenu = { id: string; texto: string }

export default function Cabecalho({ links }: { links: LinkMenu[] }) {
  const menu = useRef<HTMLDialogElement>(null)
  const fechar = () => menu.current?.close()

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-linha bg-preto">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#inicio">
          <img src={logo} alt="RACA Eventos, início" className="h-8 w-auto" />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`} className="text-cinza transition-colors hover:text-branco">{l.texto}</a>
          ))}
          <a href="#agende" className="botao min-h-10! px-5! text-sm!">Pedir orçamento</a>
        </nav>
        <button type="button" onClick={() => menu.current?.showModal()} className="botao-contorno min-h-10! px-4! text-sm! md:hidden">Menu</button>
      </div>

      {/* dialog: fecha com Esc e prende o foco */}
      <dialog ref={menu} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none bg-preto text-branco">
        <div className="flex h-full flex-col gap-7 px-5 py-4">
          <button type="button" onClick={fechar} className="botao-contorno min-h-10! self-end px-4! text-sm!">Fechar</button>
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`} onClick={fechar} className="font-titulo text-2xl">{l.texto}</a>
          ))}
          <a href="#agende" onClick={fechar} className="botao mt-4">Pedir orçamento</a>
        </div>
      </dialog>
    </header>
  )
}

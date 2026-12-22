import { useEffect, useRef, useState } from 'react'
import { useSecaoAtual } from '../lib/efeitos'
import logo from '../assets/Logo.png'

export type LinkMenu = { id: string; texto: string }

export default function Cabecalho({ links }: { links: LinkMenu[] }) {
  const menu = useRef<HTMLDialogElement>(null)
  const fechar = () => menu.current?.close()
  const [rolou, setRolou] = useState(false)
  const atual = useSecaoAtual(links.map(l => l.id))
  const progresso = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const aoRolar = () => {
      setRolou(window.scrollY > 40)
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (progresso.current) progresso.current.style.scale = `${total ? window.scrollY / total : 0} 1`
    }
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-500 ${rolou ? 'border-white/10 bg-preto/70 backdrop-blur-xl' : 'border-transparent'}`}>
      <div ref={progresso} aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-azul to-verde" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#inicio">
          <img src={logo} alt="RACA Eventos, início" className="h-8 w-auto" />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`} aria-current={atual === l.id ? 'location' : undefined} className="relative text-white/70 transition-colors aria-[current]:text-branco aria-[current]:after:scale-x-100 after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-verde after:transition-transform hover:text-branco hover:after:scale-x-100">{l.texto}</a>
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

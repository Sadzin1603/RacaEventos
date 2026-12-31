import { useEffect, useRef, useState } from 'react'
import { useSecaoAtual } from '../lib/efeitos'
import logo from '../assets/Logo.png'
import { INSTAGRAMS } from '../content/site'

export type LinkMenu = { id: string; texto: string }

export default function Cabecalho({ links }: { links: LinkMenu[] }) {
  const menu = useRef<HTMLDialogElement>(null)
  const fechar = () => menu.current?.close()
  const [rolou, setRolou] = useState(false)
  const atual = useSecaoAtual(links.map(l => l.id))
  const progresso = useRef<HTMLDivElement>(null)

  // o menu é só do celular: se a tela alargar, fecha
  useEffect(() => {
    const larga = window.matchMedia('(min-width: 48rem)')
    const aoMudar = () => larga.matches && menu.current?.close()
    larga.addEventListener('change', aoMudar)
    return () => larga.removeEventListener('change', aoMudar)
  }, [])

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
        <a href="#inicio" className="flex min-h-11 items-center">
          <img src={logo} alt="RACA Eventos, início" className="h-8 w-auto" />
        </a>
        <nav className="hidden items-center gap-4 whitespace-nowrap md:flex lg:gap-8">
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`} aria-current={atual === l.id ? 'location' : undefined} className="relative py-2.5 text-white/70 transition-colors aria-[current]:text-branco aria-[current]:after:scale-x-100 after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-verde after:transition-transform hover:text-branco hover:after:scale-x-100">{l.texto}</a>
          ))}
          <a href="#agende" className="botao min-h-11! px-5! text-sm!">Pedir orçamento</a>
        </nav>
        <button type="button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()} className="botao-contorno min-h-11! px-4! text-sm! md:hidden">Menu</button>
      </div>

      {/* dialog: fecha com Esc e prende o foco */}
      <dialog ref={menu} aria-label="Menu" className="conv-menu m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-preto p-0 text-branco">
        <div className="relative flex min-h-full flex-col overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="luz -left-40 top-16 size-96 bg-azul/50" />
            <div className="luz -right-32 bottom-10 size-80 bg-verde/35 [animation-delay:-5s]" />
          </div>
          <div className="relative flex flex-1 flex-col gap-2 px-5 py-2.5">
            <button type="button" onClick={fechar} className="botao-contorno min-h-11! self-end px-4! text-sm!">Fechar</button>
            {links.map((l, i) => (
              <a key={l.id} href={`#${l.id}`} onClick={fechar} aria-current={atual === l.id ? 'location' : undefined} className="palco-item palco-link font-titulo text-xl" style={{ '--atraso': `${i * 70}ms` } as React.CSSProperties}>{l.texto}</a>
            ))}
            <a href="#agende" onClick={fechar} className="palco-item botao mt-3 shrink-0" style={{ '--atraso': `${links.length * 70}ms` } as React.CSSProperties}>Pedir orçamento</a>
            <ul className="palco-item mt-auto flex flex-wrap gap-x-6 pt-6" style={{ '--atraso': `${(links.length + 1) * 70}ms` } as React.CSSProperties}>
              {INSTAGRAMS.map(i => (
                <li key={i}><a href={`https://instagram.com/${i}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-cinza hover:text-branco">@{i}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </header>
  )
}

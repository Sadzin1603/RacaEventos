import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo.webp'
import { INSTAGRAMS } from '../content/site'
import { useSecaoAtual } from '../lib/efeitos'
import { LINK_CONVERSA } from '../lib/whatsapp'
import IconeWhatsApp from './IconeWhatsApp'

export type LinkMenu = { id: string; texto: string }

/** Barra fixa. O WhatsApp mora aqui: sempre à mão, sem cobrir a página. */
export default function Cabecalho({ links }: { links: LinkMenu[] }) {
  const menu = useRef<HTMLDialogElement>(null)
  const fechar = () => menu.current?.close()
  const [rolou, setRolou] = useState(false)
  const atual = useSecaoAtual(links.map(l => l.id))

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 40)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${rolou ? 'bg-noite' : ''}`}>
      <div className="miolo flex h-[72px] items-center justify-between gap-3">
        <a href="#inicio" className="flex min-h-11 shrink-0 items-center">
          <img src={logo} alt="RACA Eventos, início" width={264} height={112} className="h-8 w-auto md:h-9" />
        </a>
        <nav aria-label="Seções" className="ml-auto hidden items-center gap-7 text-base lg:flex">
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`} aria-current={atual === l.id ? 'location' : undefined} className="py-2.5 font-medium decoration-verde decoration-[3px] underline-offset-8 hover:underline aria-[current]:underline">{l.texto}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2 lg:ml-5">
          <a href={LINK_CONVERSA} target="_blank" rel="noopener noreferrer" aria-label="Chamar no WhatsApp" className="botao min-h-11 px-4 text-base"><IconeWhatsApp />WhatsApp</a>
          <button type="button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()} className="botao-linha text-base lg:hidden">Menu</button>
        </div>
      </div>

      {/* dialog: fecha com Esc e prende o foco */}
      <dialog ref={menu} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-noite p-0 text-branco">
        <div className="miolo flex min-h-full flex-col pb-8">
          <div className="flex h-[72px] shrink-0 items-center justify-end">
            <button type="button" onClick={fechar} className="botao-linha text-base">Fechar</button>
          </div>
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`} onClick={fechar} className="flex min-h-14 items-center text-[clamp(1.75rem,9vw,2.75rem)] leading-none font-extrabold tracking-tight [font-stretch:125%] hover:text-verde">{l.texto}</a>
          ))}
          <a href="#agende" onClick={fechar} className="botao mt-6 self-start">Pedir orçamento</a>
          <ul className="mt-auto flex flex-wrap gap-x-6 pt-8 text-base">
            {INSTAGRAMS.map(i => <li key={i}><a href={`https://instagram.com/${i}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">@{i}</a></li>)}
          </ul>
        </div>
      </dialog>
    </header>
  )
}

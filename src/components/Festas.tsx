import { escolherEvento, type Evento } from '../lib/whatsapp'

const FESTAS: [string, string, Evento][] = [
  ['Casamento', 'Da cerimônia ao fim da pista.', 'Casamento'],
  ['Festa privada', 'Vocês contam quem vem e o que não pode faltar. A gente monta o som em cima disso.', 'Festa privada'],
  ['Evento de empresa', 'Confraternização, lançamento de produto e festa de fim de ano.', 'Evento corporativo'],
]

/** Cada linha leva ao formulário com o tipo de evento já marcado. */
export default function Festas() {
  return (
    <section id="festas" className="claro bloco bg-branco text-noite">
      <div className="miolo">
        <h2 className="titulo">Que festa você vai fazer?</h2>
        {FESTAS.map(([nome, texto, evento]) => (
          <a key={nome} href="#agende" onClick={() => escolherEvento(evento)} className="festa">
            <h3>{nome}</h3>
            <span>{texto}</span>
            <span className="mt-2 font-bold underline decoration-2 underline-offset-4 lg:mt-0">Pedir orçamento</span>
          </a>
        ))}
      </div>
    </section>
  )
}

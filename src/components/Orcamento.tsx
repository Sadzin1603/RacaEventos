import { useState } from 'react'
import { WHATSAPP } from '../content/site'
import { dataLocal } from '../lib/shows'
import { linkOrcamento, type Pedido } from '../lib/whatsapp'

const VAZIO: Pedido = { nome: '', email: '', evento: '', data: '', local: '', convidados: '', mensagem: '' }
const EVENTOS = ['Casamento', 'Evento corporativo', 'Festa privada', 'Outro']

export default function Orcamento() {
  const [pedido, setPedido] = useState(VAZIO)

  const campo = (nome: keyof Pedido) => ({
    name: nome,
    value: pedido[nome],
    className: 'campo',
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setPedido(p => ({ ...p, [nome]: e.target.value })),
  })

  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    window.open(linkOrcamento(pedido), '_blank', 'noopener')
  }

  return (
    <section id="agende" className="secao max-w-3xl!">
      <h2 className="titulo">Peça seu orçamento</h2>
      <p className="-mt-6 mb-8 text-lg text-cinza">A mensagem sai pronta no WhatsApp. É só enviar.</p>
      <form onSubmit={enviar} className="grid gap-4 md:grid-cols-2">
        <label>Nome<input {...campo('nome')} required autoComplete="name" /></label>
        <label>E-mail<input {...campo('email')} type="email" required autoComplete="email" /></label>
        <label>Tipo de evento
          <select {...campo('evento')} required>
            <option value="" disabled>Escolha</option>
            {EVENTOS.map(t => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>Data (opcional)<input {...campo('data')} type="date" min={dataLocal(new Date())} /></label>
        <label>Local (opcional)<input {...campo('local')} /></label>
        <label>Convidados (opcional)<input {...campo('convidados')} type="number" min="1" inputMode="numeric" /></label>
        <label className="md:col-span-2">Sobre o evento (opcional)<textarea {...campo('mensagem')} rows={4} /></label>
        <button type="submit" className="botao md:col-span-2">Enviar pelo WhatsApp</button>
      </form>
      <p className="mt-6 text-cinza">
        Prefere conversar direto?{' '}
        <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="text-branco underline underline-offset-4">Fale com o DJ Cleo</a>
      </p>
    </section>
  )
}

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
    <section id="agende" className="relative overflow-hidden">
      <div aria-hidden className="luz left-0 top-20 size-96 bg-azul/35" />
      <div aria-hidden className="luz bottom-10 right-0 size-80 bg-verde/25 [animation-delay:-4s]" />
      <div className="secao relative max-w-3xl!">
      <h2 className="titulo" data-revelar>Peça seu <span className="degrade">orçamento</span></h2>
      <p className="-mt-6 mb-8 text-lg text-cinza">A mensagem sai pronta no WhatsApp. É só enviar.</p>
      <form onSubmit={enviar} data-revelar className="grid gap-4 rounded-3xl border border-white/10 bg-preto/60 p-5 backdrop-blur-md md:grid-cols-2 md:p-8">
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
      </div>
    </section>
  )
}

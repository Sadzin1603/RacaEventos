import { useEffect, useState } from 'react'
import { useHoje } from '../lib/efeitos'
import { ESCOLHER_EVENTO, EVENTOS, LINK_CONVERSA, linkOrcamento, textoOrcamento, type Evento, type Pedido } from '../lib/whatsapp'

const VAZIO: Pedido = { nome: '', email: '', evento: '', data: '', local: '', convidados: '', mensagem: '' }
const ROTULO = 'flex min-w-0 flex-col gap-2 font-semibold'

export default function Orcamento() {
  const hoje = useHoje()
  const [pedido, setPedido] = useState(VAZIO)
  // link do último envio, para quem teve a janela bloqueada
  const [enviado, setEnviado] = useState('')

  const mudar = (nome: keyof Pedido, valor: string) => {
    setPedido(p => ({ ...p, [nome]: valor }))
    setEnviado('')
  }

  useEffect(() => {
    const aoEscolher = (e: Event) => mudar('evento', (e as CustomEvent<Evento>).detail)
    window.addEventListener(ESCOLHER_EVENTO, aoEscolher)
    return () => window.removeEventListener(ESCOLHER_EVENTO, aoEscolher)
  }, [])

  const campo = (nome: keyof Pedido) => ({
    name: nome,
    value: pedido[nome],
    className: 'campo font-normal',
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => mudar(nome, e.target.value),
  })

  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    const link = linkOrcamento(pedido)
    // com 'noopener' o retorno é sempre null, então o link reserva aparece em todo envio
    window.open(link, '_blank', 'noopener')
    setEnviado(link)
  }

  return (
    <section id="agende" className="claro bloco bg-branco text-noite">
      <div className="miolo grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="titulo mb-5!">Peça seu orçamento</h2>
          <p className="max-w-[26em]">Preencha o básico. A mensagem abre pronta no WhatsApp, e você só envia.</p>
          <a href={LINK_CONVERSA} target="_blank" rel="noopener noreferrer" className="link mt-3">Prefiro conversar direto</a>
          <div className="mt-10 hidden max-w-[26em] lg:block">
            <h3 className="mb-3 text-base">Sua mensagem</h3>
            <p tabIndex={0} role="group" aria-label="Prévia da mensagem" className="max-h-80 overflow-y-auto bg-[#e6ebf3] p-5 text-base break-words whitespace-pre-wrap">{textoOrcamento(pedido)}</p>
          </div>
        </div>
        <form onSubmit={enviar} className="grid grid-cols-1 content-start gap-6 md:grid-cols-2 lg:col-span-7">
          <fieldset className="min-w-0 md:col-span-2">
            <legend className="mb-2 font-semibold">Tipo de evento</legend>
            <div className="flex flex-wrap gap-2.5">
              {EVENTOS.map(t => (
                <label key={t} className="opcao">
                  <input type="radio" name="evento" value={t} required checked={pedido.evento === t} onChange={() => mudar('evento', t)} />
                  <span>{t}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className={ROTULO}>Seu nome<input {...campo('nome')} required autoComplete="name" /></label>
          <label className={ROTULO}>Data (opcional)<input {...campo('data')} type="date" min={hoje} /></label>
          <label className={`${ROTULO} md:col-span-2`}>Local (opcional)<input {...campo('local')} placeholder="Bairro, cidade ou nome do espaço" /></label>
          <details className="md:col-span-2">
            <summary className="flex min-h-11 w-fit cursor-pointer list-item items-center py-2 font-bold underline underline-offset-4">Contar mais sobre a festa (opcional)</summary>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              <label className={ROTULO}>Convidados<input {...campo('convidados')} type="number" min="1" inputMode="numeric" /></label>
              <label className={ROTULO}>E-mail<input {...campo('email')} type="email" autoComplete="email" /></label>
              <label className={`${ROTULO} md:col-span-2`}>Sobre o evento<textarea {...campo('mensagem')} rows={4} /></label>
            </div>
          </details>
          <button type="submit" className="botao md:col-span-2">Enviar pelo WhatsApp</button>
          <div role="status" className="md:col-span-2">
            {enviado && <p>O WhatsApp não abriu? <a href={enviado} target="_blank" rel="noopener noreferrer" className="link">Abrir a mensagem</a></p>}
          </div>
        </form>
      </div>
    </section>
  )
}

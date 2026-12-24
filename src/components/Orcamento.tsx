import { useEffect, useState } from 'react'
import { WHATSAPP } from '../content/site'
import { dataLocal } from '../lib/shows'
import { ESCOLHER_EVENTO, EVENTOS, linkOrcamento, type Evento, type Pedido } from '../lib/whatsapp'
import PreviaMensagem from './PreviaMensagem'

const VAZIO: Pedido = { nome: '', email: '', evento: '', data: '', local: '', convidados: '', mensagem: '' }
const ROTULO = 'flex min-w-0 flex-col gap-2'

export default function Orcamento() {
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
    className: 'campo min-w-0',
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
    <section id="agende" className="relative overflow-clip">
      <div aria-hidden className="luz left-0 top-20 size-96 bg-azul/35" />
      <div aria-hidden className="luz bottom-10 right-0 size-80 bg-verde/25 [animation-delay:-4s]" />
      <div className="secao relative">
        <h2 className="titulo" data-revelar>Peça seu <span className="degrade">orçamento</span></h2>
        <p className="-mt-6 mb-8 text-lg text-cinza">A mensagem sai pronta no WhatsApp. É só enviar.</p>
        {/* o botão flutuante some enquanto este bloco está na tela */}
        <div data-sem-zap className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div>
            <form onSubmit={enviar} data-revelar className="grid grid-cols-1 gap-5 rounded-3xl border border-white/10 bg-preto/60 p-5 backdrop-blur-md md:grid-cols-2 md:p-8">
              <label className={ROTULO}>Nome<input {...campo('nome')} required autoComplete="name" /></label>
              <label className={ROTULO}>E-mail (opcional)<input {...campo('email')} type="email" autoComplete="email" /></label>
              <fieldset className="min-w-0 md:col-span-2">
                <legend className="mb-2">Tipo de evento</legend>
                <div className="flex flex-wrap gap-2.5">
                  {EVENTOS.map(t => (
                    <label key={t} className="conv-chip">
                      <input type="radio" name="evento" value={t} required checked={pedido.evento === t} onChange={() => mudar('evento', t)} />
                      <span>{t}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className={ROTULO}>Data (opcional)<input {...campo('data')} type="date" min={dataLocal(new Date())} /></label>
              <label className={ROTULO}>Local (opcional)<input {...campo('local')} /></label>
              <label className={`${ROTULO} md:col-span-2`}>Convidados (opcional)<input {...campo('convidados')} type="number" min="1" inputMode="numeric" /></label>
              <label className={`${ROTULO} md:col-span-2`}>Sobre o evento (opcional)<textarea {...campo('mensagem')} rows={4} /></label>
              <button type="submit" className="botao md:col-span-2">Enviar pelo WhatsApp</button>
            </form>
            <div role="status">
              {enviado && (
                <p className="mt-3 text-cinza">
                  O WhatsApp não abriu?{' '}
                  <a href={enviado} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-branco underline underline-offset-4">Abrir a mensagem</a>
                </p>
              )}
            </div>
          </div>
          <div className="min-w-0 lg:sticky lg:top-24">
            <div data-revelar style={{ '--atraso': '.15s' } as React.CSSProperties}>
              <PreviaMensagem pedido={pedido} />
            </div>
          </div>
        </div>
        <p className="mt-6 text-cinza">
          Prefere conversar direto?{' '}
          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-branco underline underline-offset-4">Fale com o DJ Cleo</a>
        </p>
      </div>
    </section>
  )
}

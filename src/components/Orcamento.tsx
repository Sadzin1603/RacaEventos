import { useEffect, useRef, useState } from 'react'
import { dataLocal } from '../lib/shows'
import { ESCOLHER_EVENTO, EVENTOS, LINK_CONVERSA, linkOrcamento, type Evento, type Pedido } from '../lib/whatsapp'
import PreviaMensagem from './PreviaMensagem'

const VAZIO: Pedido = { nome: '', email: '', evento: '', data: '', local: '', convidados: '', mensagem: '' }
const ROTULO = 'flex min-w-0 flex-col gap-2'

type Erros = Partial<Record<keyof Pedido, string>>

// na ordem em que aparecem, para o foco ir ao primeiro erro
function conferir(p: Pedido, form: HTMLFormElement): Erros {
  const entrada = (nome: keyof Pedido) => form.elements.namedItem(nome) as HTMLInputElement
  const erros: Erros = {}
  if (!p.evento) erros.evento = 'Escolha o tipo de evento.'
  if (entrada('data').validity.badInput) erros.data = 'Complete a data ou deixe em branco.'
  else if (p.data && p.data < dataLocal(new Date())) erros.data = 'Escolha uma data a partir de hoje.'
  if (!p.nome.trim()) erros.nome = 'Escreva seu nome.'
  if (p.convidados && !Number(p.convidados)) erros.convidados = 'Use um número maior que zero, ou deixe em branco.'
  if (p.email && !entrada('email').validity.valid) erros.email = 'Confira o e-mail, ou deixe em branco.'
  return erros
}

export default function Orcamento() {
  const [pedido, setPedido] = useState(VAZIO)
  // link do último envio, para quem teve a janela bloqueada
  const [enviado, setEnviado] = useState('')

  const [erros, setErros] = useState<Erros>({})
  const detalhes = useRef<HTMLDetailsElement>(null)

  const mudar = (nome: keyof Pedido, valor: string) => {
    setPedido(p => ({ ...p, [nome]: valor }))
    setErros(e => ({ ...e, [nome]: undefined }))
    setEnviado('')
  }

  useEffect(() => {
    const aoEscolher = (e: Event) => mudar('evento', (e as CustomEvent<Evento>).detail)
    window.addEventListener(ESCOLHER_EVENTO, aoEscolher)
    return () => window.removeEventListener(ESCOLHER_EVENTO, aoEscolher)
  }, [])

  const avisos = (nome: keyof Pedido) => ({
    'aria-invalid': !!erros[nome] || undefined,
    'aria-describedby': erros[nome] ? `erro-${nome}` : undefined,
  })

  const erro = (nome: keyof Pedido) => erros[nome] && <span id={`erro-${nome}`} className="conv-erro">{erros[nome]}</span>

  const campo = (nome: keyof Pedido) => ({
    name: nome,
    value: pedido[nome],
    className: 'campo min-w-0',
    ...avisos(nome),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => mudar(nome, e.target.value),
  })

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const achados = conferir(pedido, form)
    setErros(achados)
    const primeiro = Object.keys(achados)[0]
    if (primeiro) {
      // o campo com erro pode estar dentro dos detalhes fechados
      if (achados.convidados || achados.email) detalhes.current!.open = true
      const alvo = form.elements.namedItem(primeiro)
      ;(alvo instanceof RadioNodeList ? (alvo[0] as HTMLInputElement) : (alvo as HTMLInputElement)).focus()
      return
    }
    const link = linkOrcamento(pedido)
    // com 'noopener' o retorno é sempre null, então o link reserva aparece em todo envio
    window.open(link, '_blank', 'noopener')
    setEnviado(link)
  }

  return (
    <section id="agende" className="relative overflow-clip">
      <div aria-hidden className="luz left-0 top-20 size-96 bg-azul/35" />
      <div aria-hidden className="luz bottom-10 right-0 size-80 bg-verde/25 [animation-delay:-4s]" />
      <div className="secao conv-secao relative">
        <h2 className="titulo" data-revelar>Peça seu <span className="degrade">orçamento</span></h2>
        <p className="-mt-6 mb-8 text-lg text-cinza">Só o tipo de evento e o seu nome são obrigatórios. A mensagem sai pronta no WhatsApp.</p>
        {/* o botão flutuante some enquanto este bloco está na tela */}
        <div data-sem-zap className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <form noValidate onSubmit={enviar} data-revelar className="conv-form grid grid-cols-1 content-start gap-5 rounded-3xl border border-white/10 bg-preto/60 p-5 backdrop-blur-md md:grid-cols-2 md:p-8">
            <fieldset className="min-w-0 md:col-span-2" aria-describedby={erros.evento ? 'erro-evento' : undefined}>
              <legend className="mb-2">Tipo de evento</legend>
              <div className="conv-chips" data-erro={!!erros.evento || undefined}>
                {EVENTOS.map(t => (
                  <label key={t} className="conv-chip">
                    <input type="radio" name="evento" value={t} required checked={pedido.evento === t} onChange={() => mudar('evento', t)} />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
              {erro('evento')}
            </fieldset>
            <label className={ROTULO}>Data (opcional)<input {...campo('data')} type="date" min={dataLocal(new Date())} />{erro('data')}</label>
            <label className={ROTULO}>Local (opcional)<input {...campo('local')} placeholder="Bairro, cidade ou espaço" /></label>
            <label className={`${ROTULO} md:col-span-2`}>Seu nome<input {...campo('nome')} required autoComplete="name" />{erro('nome')}</label>
            <details ref={detalhes} className="conv-detalhes md:col-span-2">
              <summary>Mais detalhes (opcional)</summary>
              <div className="grid grid-cols-1 gap-5 pt-3 md:grid-cols-2">
                <label className={ROTULO}>Convidados<input {...campo('convidados')} inputMode="numeric" onChange={e => mudar('convidados', e.target.value.replace(/\D/g, ''))} />{erro('convidados')}</label>
                <label className={ROTULO}>E-mail<input {...campo('email')} type="email" autoComplete="email" />{erro('email')}</label>
                <label className={`${ROTULO} md:col-span-2`}>Sobre o evento<textarea {...campo('mensagem')} rows={3} placeholder="Horário, estilo de música, o que não pode faltar" /></label>
              </div>
            </details>
            <button type="submit" className="botao md:col-span-2">Enviar pelo WhatsApp</button>
            <div role="status" className="empty:hidden md:col-span-2">
              {enviado && (
                <div className="conv-enviado">
                  <p className="font-bold">Falta um passo: toque em enviar no WhatsApp.</p>
                  <p className="text-cinza">
                    O WhatsApp não abriu?{' '}
                    <a href={enviado} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-branco underline underline-offset-4">Abrir a mensagem</a>
                  </p>
                </div>
              )}
            </div>
          </form>
          <div data-revelar className="min-w-0" style={{ '--atraso': '.15s' } as React.CSSProperties}>
            <PreviaMensagem pedido={pedido} />
          </div>
        </div>
        <p className="mt-6 text-cinza">
          Prefere conversar direto?{' '}
          <a href={LINK_CONVERSA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-branco underline underline-offset-4">Fale com o DJ Cleo</a>
        </p>
      </div>
    </section>
  )
}

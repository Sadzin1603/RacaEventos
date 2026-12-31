import { WHATSAPP } from '../content/site'

export const EVENTOS = ['Casamento', 'Evento corporativo', 'Festa privada', 'Outro'] as const

export type Evento = (typeof EVENTOS)[number]

export type Pedido = {
  nome: string
  email: string
  evento: string
  data: string
  local: string
  convidados: string
  mensagem: string
}

/** Avisa o formulário de qual tipo de evento o visitante escolheu nos serviços. */
export const ESCOLHER_EVENTO = 'raca:escolher-evento'

export function escolherEvento(evento: Evento) {
  window.dispatchEvent(new CustomEvent<Evento>(ESCOLHER_EVENTO, { detail: evento }))
}

/** Texto enviado no WhatsApp; a prévia do formulário usa a mesma função. */
export function textoOrcamento(p: Pedido): string {
  const linhas = [
    ['Nome', p.nome],
    ['E-mail', p.email],
    ['Tipo de evento', p.evento],
    ['Data', p.data.split('-').reverse().join('/')],
    ['Local', p.local],
    ['Convidados', p.convidados],
  ]
    .map(([k, v]) => [k, v.trim()])
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
  return [
    'Olá! Quero pedir um orçamento.',
    ...(linhas.length ? ['', ...linhas] : []),
    ...(p.mensagem.trim() ? ['', p.mensagem.trim()] : []),
  ].join('\n')
}

export function linkOrcamento(p: Pedido): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(textoOrcamento(p))}`
}

/** Conversa direta, já com uma primeira mensagem. */
export const LINK_CONVERSA = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Olá! Vi o site da RACA Eventos e quero pedir um orçamento.')}`

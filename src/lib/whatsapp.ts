import { WHATSAPP } from '../content/site'

export type Pedido = {
  nome: string
  email: string
  evento: string
  data: string
  local: string
  convidados: string
  mensagem: string
}

export function linkOrcamento(p: Pedido): string {
  const linhas = [
    ['Nome', p.nome],
    ['E-mail', p.email],
    ['Tipo de evento', p.evento],
    ['Data', p.data.split('-').reverse().join('/')],
    ['Local', p.local],
    ['Convidados', p.convidados],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
  const texto = ['Olá! Quero pedir um orçamento.', '', ...linhas, ...(p.mensagem ? ['', p.mensagem] : [])]
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto.join('\n'))}`
}

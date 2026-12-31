import { useEffect, useRef } from 'react'
import { textoOrcamento, type Pedido } from '../lib/whatsapp'

/** Balão com o texto exato que vai para o WhatsApp. */
export default function PreviaMensagem({ pedido }: { pedido: Pedido }) {
  const balao = useRef<HTMLDivElement>(null)

  // em telas grandes o balão tem rolagem: acompanha o fim enquanto a pessoa escreve
  useEffect(() => {
    if (pedido.mensagem && balao.current) balao.current.scrollTop = balao.current.scrollHeight
  }, [pedido.mensagem])

  const vazio = !Object.values(pedido).some(v => v.trim())

  return (
    <div className="conv-conversa">
      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
        <span aria-hidden className="conv-avatar">C</span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm">Sua mensagem</h3>
          <p className="text-sm text-cinza">para o DJ Cleo</p>
        </div>
        <div aria-hidden className="equalizador h-5!">
          {[0, 1, 2, 3, 4].map(n => <i key={n} style={{ animationDelay: `-${n * 170}ms` }} />)}
        </div>
      </div>
      <div className="conv-papel">
        {vazio && <p className="conv-dica">Preencha o formulário e a mensagem se monta aqui</p>}
        <div ref={balao} tabIndex={0} role="group" aria-label="Prévia da mensagem" className="conv-balao">
          {textoOrcamento(pedido)}
        </div>
      </div>
      <p className="border-t border-white/10 px-5 py-3 text-sm text-cinza">É esse texto que abre no seu WhatsApp.</p>
    </div>
  )
}

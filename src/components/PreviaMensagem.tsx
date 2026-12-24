import { useEffect, useRef } from 'react'
import { textoOrcamento, type Pedido } from '../lib/whatsapp'

/** Balão com o texto exato que vai para o WhatsApp. */
export default function PreviaMensagem({ pedido }: { pedido: Pedido }) {
  const balao = useRef<HTMLDivElement>(null)

  // em telas grandes o balão tem rolagem: acompanha o fim enquanto a pessoa escreve
  useEffect(() => {
    if (pedido.mensagem && balao.current) balao.current.scrollTop = balao.current.scrollHeight
  }, [pedido.mensagem])

  return (
    <div className="rounded-3xl border border-white/10 bg-preto/60 p-5 backdrop-blur-md md:p-6">
      <div className="mb-4 flex items-end justify-between gap-4">
        <h3 className="text-base">Sua mensagem</h3>
        <div aria-hidden className="equalizador h-5!">
          {[0, 1, 2, 3, 4].map(n => <i key={n} style={{ animationDelay: `-${n * 170}ms` }} />)}
        </div>
      </div>
      <div className="conv-balao-area">
        <div ref={balao} tabIndex={0} role="group" aria-label="Prévia da mensagem" className="conv-balao">
          {textoOrcamento(pedido)}
        </div>
      </div>
      <p className="mt-4 text-sm text-cinza">É esse texto que abre no seu WhatsApp.</p>
    </div>
  )
}

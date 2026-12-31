import { useEffect, useState } from 'react'

/** Aplica nos elementos que já existem e nos que aparecerem depois; devolve quem desliga. */
function aoSurgir(seletor: string, aplicar: (el: Element) => void) {
  const vistos = new WeakSet<Element>()
  const procurar = () => document.querySelectorAll(seletor).forEach(el => {
    if (vistos.has(el)) return
    vistos.add(el)
    aplicar(el)
  })
  procurar()
  const vigia = new MutationObserver(procurar)
  vigia.observe(document.body, { childList: true, subtree: true })
  return () => vigia.disconnect()
}

/** Faz os elementos com data-revelar entrarem quando aparecem na tela. */
export function useRevelar() {
  useEffect(() => {
    const raiz = document.documentElement
    const visor = new IntersectionObserver(
      entradas => entradas.forEach(e => {
        if (!e.isIntersecting) return
        e.target.classList.add('visivel')
        visor.unobserve(e.target)
      }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    const parar = aoSurgir('[data-revelar]', el => visor.observe(el))
    raiz.classList.add('anima')
    return () => {
      parar()
      visor.disconnect()
      raiz.classList.remove('anima')
    }
  }, [])
}

type Gravar = (el: HTMLElement, area: DOMRect, x: number, y: number) => void
type Ponteiro = { currentTarget: HTMLElement; clientX: number; clientY: number }

const fila = new Map<Gravar, [HTMLElement, number, number]>()
const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)')

/** O mouse dispara várias vezes por quadro: mede e grava uma vez só. */
function noQuadro(gravar: Gravar, e: Ponteiro) {
  if (!fila.size) requestAnimationFrame(() => {
    // mede tudo antes de gravar, para o navegador não recalcular no meio
    const lote = [...fila].map(([g, [el, x, y]]) => [g, el, el.getBoundingClientRect(), x, y] as const)
    fila.clear()
    lote.forEach(([g, el, area, x, y]) => g(el, area, x - area.left, y - area.top))
  })
  fila.set(gravar, [e.currentTarget, e.clientX, e.clientY])
}

const holofote: Gravar = (el, _, x, y) => {
  el.style.setProperty('--x', `${x}px`)
  el.style.setProperty('--y', `${y}px`)
}

const inclinacao: Gravar = (el, area, x, y) => {
  el.style.setProperty('--ry', `${(x / area.width - 0.5) * 10}deg`)
  el.style.setProperty('--rx', `${(0.5 - y / area.height) * 10}deg`)
}

const profundidade: Gravar = (el, area, x, y) => {
  el.style.setProperty('--px', `${(x / area.width) * 2 - 1}`)
  el.style.setProperty('--py', `${(y / area.height) * 2 - 1}`)
}

/** Holofote que acompanha o mouse: grava a posição em --x e --y. */
export function seguirMouse(e: React.MouseEvent<HTMLElement>) {
  noQuadro(holofote, e)
}

/** Inclina o cartão conforme a posição do mouse; soltarCartao volta ao normal. */
export function inclinarCartao(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse' || menosMovimento.matches) return
  noQuadro(inclinacao, e)
}

export function soltarCartao(e: React.PointerEvent<HTMLElement>) {
  fila.delete(inclinacao)
  e.currentTarget.style.removeProperty('--rx')
  e.currentTarget.style.removeProperty('--ry')
}

/** Devolve o id da seção que está no meio da tela. */
export function useSecaoAtual(ids: string[]) {
  const [atual, setAtual] = useState('')
  const chave = ids.join()
  useEffect(() => {
    const visor = new IntersectionObserver(
      entradas => entradas.forEach(e => {
        const id = e.target.id
        setAtual(a => (e.isIntersecting ? id : a === id ? '' : a))
      }),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    chave.split(',').forEach(id => {
      const el = document.getElementById(id)
      if (el) visor.observe(el)
    })
    return () => visor.disconnect()
  }, [chave])
  return atual
}

/** Profundidade da abertura: grava a posição do mouse em --px e --py (de -1 a 1). */
export function moverPalco(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse' || menosMovimento.matches) return
  noQuadro(profundidade, e)
}

export function pararPalco(e: React.PointerEvent<HTMLElement>) {
  fila.delete(profundidade)
  e.currentTarget.style.removeProperty('--px')
  e.currentTarget.style.removeProperty('--py')
}

/** Pausa as animações infinitas que estão fora da tela (classe palco-parado). */
export function usePausarForaDaTela() {
  useEffect(() => {
    // observa o contêiner: o próprio elemento se move e ficaria entrando e saindo
    const grupos = new Map<Element, Element[]>()
    const visor = new IntersectionObserver(
      entradas => entradas.forEach(e => grupos.get(e.target)?.forEach(el => el.classList.toggle('palco-parado', !e.isIntersecting))),
      { rootMargin: '200px' },
    )
    const parar = aoSurgir('.luz, .feixe, .equalizador, .letreiro, .palco-ponto, .palco-rolar, .lente, .fotos-fumaca, .fotos-chao, .fotos-particulas, .degrade, .conv-papel', el => {
      const area = el.closest('section') ?? el.parentElement!
      grupos.set(area, [...(grupos.get(area) ?? []), el])
      // observar de novo faz o visor avisar o estado atual, já valendo para o recém-chegado
      visor.unobserve(area)
      visor.observe(area)
    })
    return () => {
      parar()
      visor.disconnect()
      grupos.forEach(els => els.forEach(el => el.classList.remove('palco-parado')))
    }
  }, [])
}

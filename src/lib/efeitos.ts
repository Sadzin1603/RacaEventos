import { useEffect, useState } from 'react'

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
    document.querySelectorAll('[data-revelar]').forEach(el => visor.observe(el))
    raiz.classList.add('anima')
    return () => {
      visor.disconnect()
      raiz.classList.remove('anima')
    }
  }, [])
}

/** Holofote que acompanha o mouse: grava a posição em --x e --y. */
export function seguirMouse(e: React.MouseEvent<HTMLElement>) {
  const area = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - area.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - area.top}px`)
}

/** Inclina o cartão conforme a posição do mouse; soltarCartao volta ao normal. */
export function inclinarCartao(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const a = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - a.left) / a.width - 0.5) * 10}deg`)
  e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - a.top) / a.height) * 10}deg`)
}

export function soltarCartao(e: React.PointerEvent<HTMLElement>) {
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
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const a = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--px', `${((e.clientX - a.left) / a.width) * 2 - 1}`)
  e.currentTarget.style.setProperty('--py', `${((e.clientY - a.top) / a.height) * 2 - 1}`)
}

export function pararPalco(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.removeProperty('--px')
  e.currentTarget.style.removeProperty('--py')
}

/** Pausa as animações infinitas que estão fora da tela (classe palco-parado). */
export function usePausarForaDaTela() {
  useEffect(() => {
    // observa o contêiner: o próprio elemento se move e ficaria entrando e saindo
    const grupos = new Map<Element, Element[]>()
    document.querySelectorAll('.luz, .feixe, .equalizador, .letreiro, .palco-ponto, .palco-rolar, .lente, .fotos-fumaca, .fotos-chao, .fotos-particulas').forEach(el => {
      const area = el.closest('section') ?? el.parentElement!
      grupos.set(area, [...(grupos.get(area) ?? []), el])
    })
    const visor = new IntersectionObserver(
      entradas => entradas.forEach(e => grupos.get(e.target)?.forEach(el => el.classList.toggle('palco-parado', !e.isIntersecting))),
      { rootMargin: '200px' },
    )
    grupos.forEach((_, area) => visor.observe(area))
    return () => {
      visor.disconnect()
      grupos.forEach(els => els.forEach(el => el.classList.remove('palco-parado')))
    }
  }, [])
}

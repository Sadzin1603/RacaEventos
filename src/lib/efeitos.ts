import { useEffect } from 'react'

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

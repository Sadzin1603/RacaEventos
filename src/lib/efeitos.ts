import { useEffect, useState, useSyncExternalStore } from 'react'
import { dataLocal } from './shows'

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

const semAviso = () => () => {}

/** Hoje em AAAA-MM-DD. O HTML pronto usa o dia da publicação; o navegador corrige ao abrir. */
export const useHoje = () => useSyncExternalStore(semAviso, () => dataLocal(new Date()), () => __DIA_DA_PUBLICACAO__)

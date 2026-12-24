import type { Show } from '../content/shows'

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

/** Data local no formato AAAA-MM-DD */
export function dataLocal(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export function separarShows(shows: Show[], agora: string) {
  // "AAAA-MM" vale pelo mês inteiro
  const futuro = (s: Show) => s.data >= agora.slice(0, s.data.length)
  return {
    proximos: shows.filter(futuro).sort((a, b) => a.data.localeCompare(b.data)),
    realizados: shows.filter(s => !futuro(s)).sort((a, b) => b.data.localeCompare(a.data)),
  }
}

export function formatarData(data: string): string {
  const [ano, mes, dia] = data.split('-')
  return `${dia ? `${Number(dia)} ` : ''}${MESES[Number(mes) - 1]} ${ano}`
}

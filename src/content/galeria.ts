import type { Evento } from '../lib/whatsapp'
import bandeira720 from '../assets/duo-bandeira-720.webp'
import bandeira from '../assets/duo-bandeira-1066.webp'
import luz720 from '../assets/luz-azul-720.webp'
import luz from '../assets/luz-azul-1200.webp'
import retrato720 from '../assets/cleo-e-ruh-720.webp'
import retrato from '../assets/cleo-e-ruh-1373.webp'

export type Midia = { evento?: Evento } & (
  | { tipo: 'foto'; src: string; alt: string; largura?: number; altura?: number; menor?: string }
  | { tipo: 'youtube'; id: string; titulo: string }
)

/**
 * A ordem daqui é a ordem na página.
 * Com `evento: 'Casamento'` (ou outro tipo) em fotos de dois tipos ou mais, o filtro aparece sozinho.
 */
export const GALERIA: Midia[] = [
  { tipo: 'foto', src: bandeira, menor: bandeira720, alt: 'O duo tocando com a bandeira da RACA na mesa', largura: 1066, altura: 1600 },
  { tipo: 'foto', src: luz, menor: luz720, alt: 'Cleo e Ruh tocando à noite, com luz azul', largura: 1200, altura: 1095 },
  { tipo: 'foto', src: retrato, menor: retrato720, alt: 'Cleo e Ruh sorrindo antes de tocar', largura: 1373, altura: 1146 },
]

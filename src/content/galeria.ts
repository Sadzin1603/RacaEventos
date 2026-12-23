import palco from '../assets/dupla2.jpg'
import festa from '../assets/foto_dupla.jpg'
import luzes from '../assets/dupla3.jpg'
import equipamento from '../assets/equipamentos3.jpeg'
import cleo from '../assets/cleo2.jpg'
import ruzao from '../assets/raul2.jpg'

export type Midia =
  | { tipo: 'foto'; src: string; alt: string; largura?: number; altura?: number }
  | { tipo: 'youtube'; id: string; titulo: string }

/** A ordem daqui é a ordem na página. */
export const GALERIA: Midia[] = [
  { tipo: 'foto', src: festa, alt: 'Cleo e Ruzão juntos atrás da mesa de som', largura: 1440, altura: 1920 },
  { tipo: 'foto', src: palco, alt: 'O duo tocando com a bandeira da RACA na mesa', largura: 1066, altura: 1600 },
  { tipo: 'foto', src: equipamento, alt: 'Mãos mixando em uma controladora Pioneer DJ', largura: 1500, altura: 1000 },
  { tipo: 'foto', src: luzes, alt: 'Apresentação à noite com luzes azuis', largura: 1200, altura: 1600 },
  { tipo: 'foto', src: cleo, alt: 'DJ no controle ao ar livre', largura: 1200, altura: 1600 },
  { tipo: 'foto', src: ruzao, alt: 'DJ tocando durante um evento', largura: 1200, altura: 1514 },
]

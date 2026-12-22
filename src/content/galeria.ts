import palco from '../assets/dupla2.jpg'
import festa from '../assets/foto_dupla.jpg'
import luzes from '../assets/dupla3.jpg'
import equipamento from '../assets/equipamentos3.jpeg'
import cleo from '../assets/cleo2.jpg'
import ruzao from '../assets/raul2.jpg'

export type Midia =
  | { tipo: 'foto'; src: string; alt: string }
  | { tipo: 'youtube'; id: string; titulo: string }

/** A ordem daqui é a ordem na página. */
export const GALERIA: Midia[] = [
  { tipo: 'foto', src: festa, alt: 'Cleo e Ruzão juntos atrás da mesa de som' },
  { tipo: 'foto', src: palco, alt: 'O duo tocando com a bandeira da RACA na mesa' },
  { tipo: 'foto', src: equipamento, alt: 'Mãos mixando em uma controladora Pioneer DJ' },
  { tipo: 'foto', src: luzes, alt: 'Apresentação à noite com luzes azuis' },
  { tipo: 'foto', src: cleo, alt: 'DJ no controle ao ar livre' },
  { tipo: 'foto', src: ruzao, alt: 'DJ tocando durante um evento' },
]

export type SetDeMusica =
  | { plataforma: 'youtube'; id: string }
  | { plataforma: 'soundcloud'; url: string }
  | null

export const WHATSAPP = '5511958033749'

/** Coloque o arquivo em public/midia/ e escreva '/midia/abertura.mp4'. Vazio = mostra a foto. */
export const VIDEO_ABERTURA: string = ''

/** Um set para ouvir. Enquanto for null, a seção não aparece. */
export const SET: SetDeMusica = null

export const INSTAGRAMS = ['racaeventossp', 'djcleoosilva', 'eai.djruh']

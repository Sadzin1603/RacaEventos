export type Show = {
  nome: string
  /** AAAA-MM-DD, ou AAAA-MM quando o dia não importa */
  data: string
  estilo: string
  local: string
}

/** O site separa sozinho o que é próximo e o que já aconteceu. */
export const SHOWS: Show[] = [
  { nome: 'Sunset na Park', data: '2026-12-13', estilo: 'Trance, High BPM, Tech House', local: 'Fernandes Park, São Paulo, SP' },
  { nome: 'Raça Sunset', data: '2025-12', estilo: 'Sunset House, Open Format', local: 'Fernandes Park, São Paulo, SP' },
  { nome: 'Gincoteca Drinks', data: '2025-11', estilo: 'Residência, House, Open Format', local: 'São Paulo, SP' },
  { nome: 'Mansão Maromba São Miguel', data: '2025-08', estilo: 'Eletrônico, alta energia', local: 'São Miguel, SP' },
]

export type Depoimento = { nome: string; evento: string; frase: string }

/** Só depoimentos reais, com autorização do cliente. Vazio = seção escondida. */
export const DEPOIMENTOS: Depoimento[] = []

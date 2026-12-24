# Como atualizar o site

| Quero mudar | Arquivo |
| --- | --- |
| Fotos e vídeos da galeria | `src/content/galeria.ts` |
| Shows | `src/content/shows.ts` |
| Depoimentos | `src/content/depoimentos.ts` |
| Vídeo da abertura, set, WhatsApp, Instagrams | `src/content/site.ts` |

**Foto nova:** converta para WebP (o site squoosh.app faz), até uns 1600 px de
largura e 150 KB. Salve em `src/assets/`, importe no topo de `galeria.ts` e
adicione uma linha na lista. `largura`, `altura` e `menor` são opcionais.

**Fotos por tipo de evento:** escreva `evento: 'Casamento'`, `'Evento corporativo'`
ou `'Festa privada'` na linha da foto. Com dois tipos ou mais, o filtro aparece.

**Frases do Cleo e do Ruh:** em `src/components/Duo.tsx`. Só frases deles.

**Lista de equipamentos:** em `src/components/Som.tsx`.

**Vídeo na galeria:** suba no YouTube e adicione
`{ tipo: 'youtube', id: 'CODIGO', titulo: 'Nome do vídeo' }`.
O código é o que vem depois de `v=` no endereço.

**Vídeo da abertura:** MP4 curto, sem som, até 5 MB, em `public/midia/abertura.mp4`;
depois escreva `'/midia/abertura.mp4'` em `VIDEO_ABERTURA`.

**Set para ouvir:** em `site.ts`, troque o `null` de `SET` por
`{ plataforma: 'youtube', id: 'CODIGO' }` ou
`{ plataforma: 'soundcloud', url: 'https://soundcloud.com/...' }`.

**Show:** data `AAAA-MM-DD`. O site decide sozinho se é próximo ou passado.

**Depoimento:** só real e com autorização de quem escreveu.

**Domínio:** o site usa `racaeventos.com.br`. Se um dia mudar, troque no `index.html`,
em `public/robots.txt` e em `public/sitemap.xml`.

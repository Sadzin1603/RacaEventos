# Repaginada do site da RACA Eventos

## Intenção
O duo (DJ Cleo e DJ Ruzão) está fazendo muitos shows e o site serve para passar
confiança a quem vai contratar. O layout atual é considerado feio e não combina
com a marca.

## Objetivos
- Novo visual na direção "Lente espelhada".
- Base pronta para receber fotos e vídeos novos sem mexer no layout.
- Visitante vê vocês tocando, confia e pede orçamento pelo WhatsApp.

## Fora do escopo
- Painel com login, banco de dados ou backend.
- Comprar e apontar o domínio (será feito depois).
- Trocar React, Vite ou Tailwind, ou mexer nos arquivos de lock.

## Não pode acontecer
- Depoimento, show, número ou foto inventados. Sem dado real, a seção não aparece.
- Site pesado no celular.
- Publicar no ar sem aprovação (a `main` publica na Vercel).

## Abordagens consideradas
1. **Dividir em componentes e separar o conteúdo (escolhida).** Mantém a stack;
   atualizar fotos e textos vira editar um arquivo de dados.
2. Só repintar o `App.tsx` atual: mais rápido, mas cada foto nova exige mexer em
   um arquivo de 500 linhas.
3. CMS ou painel próprio: edita sem código, mas é custo e complexidade sem
   necessidade hoje.

Visual: A (lente espelhada, escolhida), B (preto e branco com o grafismo do banner),
C (fundo claro). A usa o logo e as cores que o duo já usa e valoriza vídeo.

## Visual
- Cores: preto `#000000`, branco `#ffffff`, azul `#2b4bff`, verde `#16c784`,
  cinza de texto `#a7abb8`. Sai o dourado.
- Letras: Michroma nos títulos (parecida com o logo), Archivo no texto.
- Elemento marcante: a faixa dividida azul/verde, como as lentes dos óculos.
  Usada com economia. Azul nos botões principais.
- Sem rótulo pequeno em cima de cada título, sem animação em toda seção.
- Funciona no celular, foco visível no teclado, respeita "reduzir movimento".

## Página (única, nesta ordem)
1. **Abertura:** vídeo curto em loop, sem som, com foto de capa. Enquanto não
   houver vídeo, a foto. Logo, uma frase e "Pedir orçamento".
2. **Galeria:** grade de fotos com visualização ampliada; vídeos do YouTube que só
   carregam ao clicar.
3. **O duo:** Cleo e Ruzão, com os Instagrams atuais.
4. **Serviços:** os quatro atuais. A faixa de equipamentos entra aqui.
5. **Shows:** próximos e realizados. A lista atual vira "realizados".
6. **Depoimentos:** nome, tipo de evento e frase. Escondida enquanto vazia.
7. **Ouça um set:** player do SoundCloud ou YouTube. Escondida sem link.
8. **Orçamento:** campos atuais mais local e número de convidados (opcionais);
   data não aceita passado. Abre o WhatsApp no mesmo número de hoje.
9. **Rodapé:** Instagrams atuais.

O menu só mostra links para seções visíveis.

## Conteúdo e mídia
- Textos, shows, depoimentos, fotos, vídeos e links em `src/content/`.
- Fotos em `src/assets/`, comprimidas. A foto da abertura hoje tem 1,9 MB.
- Vídeo da abertura: arquivo local MP4 de até uns 5 MB. Vídeos longos: YouTube.
- Um guia curto (`COMO-ATUALIZAR.md`) explica como adicionar foto, vídeo, show e
  depoimento.

## Prévia do link
Título, descrição e imagem 1200x630 (Open Graph). O endereço fica
`https://raca-eventos.vercel.app` até existir o domínio.

## Correções junto
- "do início ao  m" vira "do início ao fim".
- O link "Galeria" passa a levar à galeria.

## Como conferir
`build` sem erro, e conferência no navegador em largura de celular e de
computador: menu, galeria, formulário (mensagem gerada) e seções vazias
escondidas. Não há testes automatizados hoje e não serão criados.

## Fica a critério de quem constrói
Nomes de componentes, espaçamentos, como fazer a ampliação das fotos (sem
biblioteca se possível) e a redação de textos curtos de interface.

## Decisões tomadas na revisão (minhas, pode mudar)
- O que o site já afirma ("Desde 2023", equipamentos, textos do duo e os três
  shows) é real e continua. A regra de não inventar vale para conteúdo novo.
- O atalho de WhatsApp do DJ Cleo abaixo do formulário continua.
- Cada show tem data completa; o site separa próximos e realizados sozinho e
  mostra mês e ano.

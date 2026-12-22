# Repaginada do site — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans.

**Goal:** site de uma página no visual "Lente espelhada", com conteúdo separado do layout.
**Architecture:** um componente por seção, dados em `src/content/`, lógica pura em `src/lib/`.
**Tech Stack:** React 19, Vite 8, Tailwind CSS 4 (sem dependências novas).
**Spec:** docs/superpowers/specs/2026-12-22-repaginada-site-design.md

## Global Constraints
- Cores `#000000`, `#ffffff`, `#2b4bff`, `#16c784`, `#a7abb8`; Michroma nos títulos, Archivo no texto.
- Nenhum conteúdo inventado; seção sem dado não aparece nem no menu.
- Sem biblioteca nova, sem testes automatizados (spec). Verificação: `build` e navegador.
- WhatsApp: `5511958033749`.

## Review Focus
- Listas vazias (depoimentos, set, próximos shows, vídeos): nada quebrado, sem link no menu.
- Show com data só de mês (`AAAA-MM`) no mês corrente conta como próximo.
- Data passada no orçamento é recusada; data vazia é aceita.
- Tela de 375px: sem rolagem horizontal.
- Ampliação de foto e menu do celular fecham com Esc.

### Task 1: Conteúdo e lógica
**Files:** `src/content/{site,shows,galeria,depoimentos}.ts`, `src/lib/{shows,whatsapp}.ts`
**Produces:** `Show {nome; data: "AAAA-MM"|"AAAA-MM-DD"; estilo; local}`;
`separarShows(shows, hoje: Date): {proximos; realizados}`; `formatarData(data): string`;
`linkOrcamento(pedido: Pedido): string`; `Midia` = foto `{tipo:'foto';src;alt}` ou vídeo `{tipo:'youtube';id;titulo}`.
- [ ] Escrever os arquivos com o conteúdo atual do `App.tsx` · commit

### Task 2: Visual e seções
**Files:** `src/index.css`, `src/App.tsx`, `src/components/*.tsx`
**Consumes:** Task 1.
- [ ] Header, Hero (vídeo opcional com foto de capa; parado com "reduzir movimento"), Galeria, Duo, Serviços, Shows, Depoimentos, Set, Orçamento, Rodapé
- [ ] `build` sem erro · commit

### Task 3: Mídia, prévia do link e guia
**Files:** `src/assets/*`, `public/og.jpg`, `index.html`, `COMO-ATUALIZAR.md`
- [ ] Comprimir a foto de abertura, gerar `og.jpg` 1200x630, meta Open Graph, guia · commit

### Task 4: Conferência
- [ ] Navegador em 375px e computador; cada item do Review Focus; revisão do branch.

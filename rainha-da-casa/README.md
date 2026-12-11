# Rainha da Casa — Protótipo

Protótipo navegável e funcional (dados mockados) de um app de gestão doméstica: tarefas da
casa divididas com a família, lista de compras, contas do mês e cardápio da semana, tudo em
um só lugar.

> Não encontramos nenhum app ou site real chamado "Rainha da Casa" para usar como referência
> direta — este protótipo é uma interpretação própria do conceito (gestão doméstica
> colaborativa em família), não a réplica de um produto existente. Se você tinha um app
> específico em mente, mande o link que a gente ajusta.

## Stack

React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion — mesmo padrão dos outros
protótipos deste repositório, com paleta e tipografia próprias (terracota + dourado,
Fraunces + Inter).

## Funcionalidades

- **Login + Splash**
- **Início** — resumo do dia, tarefas pendentes, avatares da família, próxima conta
- **Tarefas da casa** — lista de afazeres por pessoa, com filtro por membro da família e
  marcação de concluída
- **Lista de compras** — itens agrupados por categoria, total estimado e total já no carrinho
- **Finanças da casa** — contas do mês com status (paga/pendente/vencida) e fluxo de
  pagamento simulado
- **Cardápio da semana** — café, almoço e jantar por dia, com o dia atual pré-selecionado
- **Família** — membros da casa e quantas tarefas cada um já concluiu
- **Perfil** — tema claro/escuro persistente

Todo o estado (tarefas, compras, contas, tema) é persistido em `localStorage`.

## Rodando localmente

```bash
cd rainha-da-casa
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

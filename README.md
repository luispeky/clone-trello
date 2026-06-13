# Kanban Board

Sistema Kanban estilo **Trello** — quadros, listas e cartões com **arrastar e soltar**. Tudo é salvo automaticamente no navegador (`localStorage`), sem necessidade de banco de dados ou login.

## Recursos

- 📋 **Múltiplos quadros**, cada um com sua cor de fundo
- 🗂️ **Listas (colunas)** ilimitadas por quadro
- 🃏 **Cartões** com título, descrição, etiquetas coloridas e prazo
- 🖱️ **Arrastar e soltar** cartões entre listas e reordenar dentro da lista
- 🎨 **8 cores de tema** por quadro
- 💾 **Persistência automática** no navegador (localStorage)
- ⚡ Next.js 15 (App Router) + React + TypeScript + Tailwind CSS

## Como rodar

```bash
npm install
npm run dev
```

Acesse **http://localhost:3008**.

## Scripts

| Comando         | O que faz                          |
| --------------- | ---------------------------------- |
| `npm run dev`   | Servidor de desenvolvimento (3008) |
| `npm run build` | Build de produção                  |
| `npm start`     | Sobe o build de produção (3008)    |
| `npm run lint`  | Lint                               |

## Estrutura

```
app/
  page.tsx              # Home — lista de quadros
  board/[id]/page.tsx   # Visão de um quadro (listas + cartões)
components/
  board/                # ListColumn, CardItem, CardModal, AddCardForm, AddListForm, BoardHeader
  ui/Modal.tsx          # Modal reutilizável
  CreateBoardModal.tsx
lib/
  store.tsx             # Estado global + persistência (localStorage)
  dnd.tsx               # Contexto de drag-and-drop
  types.ts / constants.ts / utils.ts
```

> Os dados ficam apenas no navegador. Limpar os dados do site apaga os quadros.

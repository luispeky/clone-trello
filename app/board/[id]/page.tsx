"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FrownIcon } from "lucide-react";
import { useStore } from "@/lib/store";
import { DndProvider } from "@/lib/dnd";
import { BOARD_GRADIENTS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { BoardHeader } from "@/components/board/BoardHeader";
import { ListColumn } from "@/components/board/ListColumn";
import { AddListForm } from "@/components/board/AddListForm";
import { CardModal } from "@/components/board/CardModal";

export default function BoardPage() {
  const params = useParams<{ id: string }>();
  const boardId = params.id;
  const store = useStore();
  const board = store.getBoard(boardId);

  // Cartão aberto no modal de detalhes.
  const [openCard, setOpenCard] = useState<{ listId: string; cardId: string } | null>(
    null,
  );

  const activeCard = useMemo(() => {
    if (!board || !openCard) return null;
    const list = board.lists.find((l) => l.id === openCard.listId);
    const card = list?.cards.find((c) => c.id === openCard.cardId);
    return card && list ? { card, listTitle: list.title } : null;
  }, [board, openCard]);

  // Aguardando hidratação do localStorage.
  if (!store.hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-800 text-white/70">
        Carregando…
      </div>
    );
  }

  if (!board) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-100 text-slate-600">
        <FrownIcon size={40} className="text-slate-400" />
        <p className="font-medium">Quadro não encontrado.</p>
        <Link
          href="/"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Voltar para os quadros
        </Link>
      </div>
    );
  }

  return (
    <DndProvider>
      <main
        className={cn(
          "flex h-screen flex-col bg-gradient-to-br",
          BOARD_GRADIENTS[board.color],
        )}
      >
        <BoardHeader
          board={board}
          onRename={(title) => store.updateBoard(board.id, { title })}
          onColor={(color) => store.updateBoard(board.id, { color })}
        />

        {/* Área das listas (rolagem horizontal) */}
        <div className="thin-scroll flex flex-1 items-start gap-3 overflow-x-auto px-5 pb-5 pt-1">
          {board.lists.map((list) => (
            <ListColumn
              key={list.id}
              list={list}
              onAddCard={(title) => store.addCard(board.id, list.id, title)}
              onRename={(title) => store.renameList(board.id, list.id, title)}
              onDelete={() => store.deleteList(board.id, list.id)}
              onOpenCard={(cardId) => setOpenCard({ listId: list.id, cardId })}
              onDropCard={(fromListId, cardId, toIndex) =>
                store.moveCard(board.id, cardId, fromListId, list.id, toIndex)
              }
            />
          ))}

          <AddListForm onAdd={(title) => store.addList(board.id, title)} />
        </div>
      </main>

      <CardModal
        open={!!activeCard}
        card={activeCard?.card ?? null}
        listTitle={activeCard?.listTitle ?? ""}
        onClose={() => setOpenCard(null)}
        onSave={(patch) =>
          openCard &&
          store.updateCard(board.id, openCard.listId, openCard.cardId, patch)
        }
        onDelete={() =>
          openCard && store.deleteCard(board.id, openCard.listId, openCard.cardId)
        }
      />
    </DndProvider>
  );
}

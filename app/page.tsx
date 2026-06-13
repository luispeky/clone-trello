"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutGrid, Plus, Trash2, Layers } from "lucide-react";
import { useStore } from "@/lib/store";
import { BOARD_SWATCH } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { CreateBoardModal } from "@/components/CreateBoardModal";

export default function HomePage() {
  const { boards, hydrated, createBoard, deleteBoard } = useStore();
  const [creating, setCreating] = useState(false);

  return (
    <main className="min-h-screen">
      {/* Topo */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-sm">
            <LayoutGrid size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none text-slate-800">
              Kanban
            </h1>
            <p className="text-xs text-slate-500">Organize seus projetos</p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
            <Layers size={16} /> Seus quadros
          </h2>
          <button
            onClick={() => setCreating(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={16} /> Novo quadro
          </button>
        </div>

        {!hydrated ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-xl bg-slate-200"
              />
            ))}
          </div>
        ) : boards.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 py-20 text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <LayoutGrid size={26} />
            </div>
            <p className="mb-1 font-medium text-slate-700">
              Nenhum quadro ainda
            </p>
            <p className="mb-4 text-sm text-slate-500">
              Crie seu primeiro quadro para começar a organizar tarefas.
            </p>
            <button
              onClick={() => setCreating(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus size={16} /> Criar quadro
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {boards.map((board) => {
              const cardCount = board.lists.reduce(
                (sum, l) => sum + l.cards.length,
                0,
              );
              return (
                <Link
                  key={board.id}
                  href={`/board/${board.id}`}
                  className={cn(
                    "group relative flex h-28 flex-col justify-between overflow-hidden rounded-xl p-3.5 text-white shadow-sm transition hover:shadow-lg hover:-translate-y-0.5",
                    BOARD_SWATCH[board.color],
                  )}
                >
                  <span className="line-clamp-2 font-semibold leading-snug drop-shadow-sm">
                    {board.title}
                  </span>
                  <span className="text-xs font-medium text-white/80">
                    {board.lists.length}{" "}
                    {board.lists.length === 1 ? "lista" : "listas"} ·{" "}
                    {cardCount} {cardCount === 1 ? "cartão" : "cartões"}
                  </span>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      if (
                        confirm(
                          `Excluir o quadro "${board.title}"? Essa ação não pode ser desfeita.`,
                        )
                      ) {
                        deleteBoard(board.id);
                      }
                    }}
                    className="absolute right-2 top-2 rounded-md bg-black/20 p-1.5 text-white/90 opacity-0 transition hover:bg-black/40 group-hover:opacity-100"
                    aria-label="Excluir quadro"
                  >
                    <Trash2 size={15} />
                  </button>
                </Link>
              );
            })}

            <button
              onClick={() => setCreating(true)}
              className="flex h-28 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-slate-300 text-slate-500 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600"
            >
              <Plus size={22} />
              <span className="text-sm font-medium">Criar quadro</span>
            </button>
          </div>
        )}
      </div>

      <CreateBoardModal
        open={creating}
        onClose={() => setCreating(false)}
        onCreate={createBoard}
      />
    </main>
  );
}

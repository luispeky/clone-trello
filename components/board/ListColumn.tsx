"use client";

import { useRef, useState } from "react";
import { MoreHorizontal, Trash2 } from "lucide-react";
import type { List } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useDnd } from "@/lib/dnd";
import { CardItem } from "./CardItem";
import { AddCardForm } from "./AddCardForm";

interface Props {
  list: List;
  onAddCard: (title: string) => void;
  onRename: (title: string) => void;
  onDelete: () => void;
  onOpenCard: (cardId: string) => void;
  onDropCard: (fromListId: string, cardId: string, toIndex: number) => void;
}

/** Calcula o índice de inserção com base na posição vertical do cursor. */
function computeDropIndex(
  container: HTMLElement,
  clientY: number,
  draggingId: string | undefined,
): number {
  const cards = Array.from(
    container.querySelectorAll<HTMLElement>("[data-card-id]"),
  ).filter((el) => el.dataset.cardId !== draggingId);

  let index = 0;
  for (const el of cards) {
    const rect = el.getBoundingClientRect();
    const middle = rect.top + rect.height / 2;
    if (clientY < middle) break;
    index++;
  }
  return index;
}

export function ListColumn({
  list,
  onAddCard,
  onRename,
  onDelete,
  onOpenCard,
  onDropCard,
}: Props) {
  const { dragging, end } = useDnd();
  const [editing, setEditing] = useState(false);
  const [titleDraft, setTitleDraft] = useState(list.title);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isOver, setIsOver] = useState(false);
  const cardsRef = useRef<HTMLDivElement>(null);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsOver(false);
    if (!dragging || !cardsRef.current) return;
    const index = computeDropIndex(
      cardsRef.current,
      e.clientY,
      dragging.cardId,
    );
    onDropCard(dragging.fromListId, dragging.cardId, index);
    end();
  }

  return (
    <div className="flex max-h-full w-72 shrink-0 flex-col rounded-xl bg-slate-100/95 shadow-sm">
      {/* Cabeçalho da lista */}
      <div className="flex items-center justify-between gap-2 px-3 pb-1 pt-2.5">
        {editing ? (
          <input
            autoFocus
            value={titleDraft}
            onChange={(e) => setTitleDraft(e.target.value)}
            onBlur={() => {
              onRename(titleDraft);
              setEditing(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onRename(titleDraft);
                setEditing(false);
              }
              if (e.key === "Escape") {
                setTitleDraft(list.title);
                setEditing(false);
              }
            }}
            className="w-full rounded-md border border-blue-400 px-2 py-1 text-sm font-semibold text-slate-800 outline-none ring-2 ring-blue-100"
          />
        ) : (
          <button
            onClick={() => {
              setTitleDraft(list.title);
              setEditing(true);
            }}
            className="flex-1 truncate rounded-md px-2 py-1 text-left text-sm font-semibold text-slate-700 transition hover:bg-black/5"
          >
            {list.title}
            <span className="ml-1.5 text-xs font-normal text-slate-400">
              {list.cards.length}
            </span>
          </button>
        )}

        <div className="relative">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            onBlur={() => setTimeout(() => setMenuOpen(false), 150)}
            className="rounded-md p-1.5 text-slate-500 transition hover:bg-black/10"
            aria-label="Opções da lista"
          >
            <MoreHorizontal size={16} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-8 z-10 w-44 animate-fade-in rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
              <button
                onMouseDown={(e) => {
                  e.preventDefault();
                  if (confirm(`Excluir a lista "${list.title}" e seus cartões?`)) {
                    onDelete();
                  }
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 transition hover:bg-red-50"
              >
                <Trash2 size={15} /> Excluir lista
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Cartões */}
      <div
        ref={cardsRef}
        onDragOver={(e) => {
          if (!dragging) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = "move";
          setIsOver(true);
        }}
        onDragLeave={(e) => {
          if (e.currentTarget === e.target) setIsOver(false);
        }}
        onDrop={handleDrop}
        className={cn(
          "thin-scroll flex flex-col gap-2 overflow-y-auto px-2 py-1 transition",
          isOver && "bg-blue-100/40",
          list.cards.length === 0 && "min-h-[2.5rem]",
        )}
      >
        {list.cards.map((card) => (
          <div key={card.id} data-card-id={card.id}>
            <CardItem
              card={card}
              listId={list.id}
              onOpen={() => onOpenCard(card.id)}
            />
          </div>
        ))}
        {dragging && list.cards.length === 0 && (
          <div className="rounded-lg border-2 border-dashed border-blue-300 py-3 text-center text-xs text-blue-500">
            Solte aqui
          </div>
        )}
      </div>

      {/* Rodapé: adicionar cartão */}
      <div className="p-2">
        <AddCardForm onAdd={onAddCard} />
      </div>
    </div>
  );
}

"use client";

import { AlignLeft, Calendar } from "lucide-react";
import type { Card } from "@/lib/types";
import { LABEL_CLASSES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useDnd } from "@/lib/dnd";

interface Props {
  card: Card;
  listId: string;
  onOpen: () => void;
}

function formatDue(due: string): { label: string; overdue: boolean } {
  const date = new Date(due + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const overdue = date < today;
  const label = date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });
  return { label, overdue };
}

export function CardItem({ card, listId, onOpen }: Props) {
  const { dragging, start, end } = useDnd();
  const isDragging = dragging?.cardId === card.id;
  const due = card.dueDate ? formatDue(card.dueDate) : null;

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", card.id);
        start({ cardId: card.id, fromListId: listId });
      }}
      onDragEnd={end}
      onClick={onOpen}
      className={cn(
        "group cursor-pointer rounded-lg bg-white p-2.5 shadow-sm ring-1 ring-black/5 transition hover:ring-blue-400",
        isDragging && "card-dragging",
      )}
    >
      {card.labels.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-1">
          {card.labels.map((l) => (
            <span
              key={l.id}
              title={l.text}
              className={cn(
                "h-2 min-w-[2.5rem] rounded-full",
                LABEL_CLASSES[l.color],
              )}
            />
          ))}
        </div>
      )}

      <p className="text-sm leading-snug text-slate-800">{card.title}</p>

      {(card.description || due) && (
        <div className="mt-2 flex items-center gap-3 text-slate-400">
          {card.description && <AlignLeft size={14} />}
          {due && (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-medium",
                due.overdue
                  ? "bg-red-100 text-red-700"
                  : "bg-slate-100 text-slate-600",
              )}
            >
              <Calendar size={12} />
              {due.label}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

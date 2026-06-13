"use client";

import { useEffect, useState } from "react";
import { AlignLeft, Calendar, Tag, Trash2, Type } from "lucide-react";
import { Modal } from "../ui/Modal";
import type { Card, Label, LabelColor } from "@/lib/types";
import { LABEL_CLASSES, LABEL_COLORS } from "@/lib/constants";
import { cn, uid } from "@/lib/utils";

interface Props {
  open: boolean;
  card: Card | null;
  listTitle: string;
  onClose: () => void;
  onSave: (patch: Partial<Omit<Card, "id" | "createdAt">>) => void;
  onDelete: () => void;
}

export function CardModal({
  open,
  card,
  listTitle,
  onClose,
  onSave,
  onDelete,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [labels, setLabels] = useState<Label[]>([]);
  const [dueDate, setDueDate] = useState<string>("");

  useEffect(() => {
    if (card) {
      setTitle(card.title);
      setDescription(card.description);
      setLabels(card.labels);
      setDueDate(card.dueDate ?? "");
    }
  }, [card]);

  if (!card) return null;

  function persist(patch: Partial<Omit<Card, "id" | "createdAt">>) {
    onSave(patch);
  }

  function toggleLabel(color: LabelColor) {
    const exists = labels.find((l) => l.color === color);
    const next = exists
      ? labels.filter((l) => l.color !== color)
      : [...labels, { id: uid(), color, text: color }];
    setLabels(next);
    persist({ labels: next });
  }

  return (
    <Modal open={open} onClose={onClose} className="max-w-xl">
      <div className="space-y-5 p-5">
        {/* Título */}
        <div className="flex items-start gap-2">
          <Type size={20} className="mt-2 shrink-0 text-slate-400" />
          <div className="flex-1">
            <textarea
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() => title.trim() && persist({ title: title.trim() })}
              rows={1}
              className="w-full resize-none rounded-lg border border-transparent px-2 py-1.5 text-lg font-semibold text-slate-800 outline-none transition hover:bg-slate-50 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
            <p className="px-2 text-xs text-slate-400">
              na lista <span className="font-medium">{listTitle}</span>
            </p>
          </div>
        </div>

        {/* Etiquetas */}
        <div>
          <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-600">
            <Tag size={15} /> Etiquetas
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {LABEL_COLORS.map((color) => {
              const active = labels.some((l) => l.color === color);
              return (
                <button
                  key={color}
                  onClick={() => toggleLabel(color)}
                  className={cn(
                    "h-8 w-12 rounded-md transition hover:opacity-90",
                    LABEL_CLASSES[color],
                    active
                      ? "ring-2 ring-slate-800 ring-offset-1"
                      : "opacity-60",
                  )}
                  aria-label={color}
                />
              );
            })}
          </div>
        </div>

        {/* Prazo */}
        <div>
          <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-600">
            <Calendar size={15} /> Prazo
          </h3>
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={dueDate}
              onChange={(e) => {
                setDueDate(e.target.value);
                persist({ dueDate: e.target.value || null });
              }}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {dueDate && (
              <button
                onClick={() => {
                  setDueDate("");
                  persist({ dueDate: null });
                }}
                className="text-sm text-slate-500 underline-offset-2 hover:text-red-600 hover:underline"
              >
                limpar
              </button>
            )}
          </div>
        </div>

        {/* Descrição */}
        <div>
          <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-600">
            <AlignLeft size={15} /> Descrição
          </h3>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onBlur={() => persist({ description })}
            rows={4}
            placeholder="Adicione mais detalhes a este cartão…"
            className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Ações */}
        <div className="flex justify-between border-t border-slate-100 pt-4">
          <button
            onClick={() => {
              if (confirm("Excluir este cartão?")) {
                onDelete();
                onClose();
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            <Trash2 size={15} /> Excluir cartão
          </button>
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
          >
            Concluído
          </button>
        </div>
      </div>
    </Modal>
  );
}

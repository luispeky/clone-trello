"use client";

import { useState } from "react";
import { Modal } from "./ui/Modal";
import { BOARD_COLORS, BOARD_SWATCH } from "@/lib/constants";
import type { BoardColor } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  onCreate: (title: string, color: BoardColor) => void;
}

export function CreateBoardModal({ open, onClose, onCreate }: Props) {
  const [title, setTitle] = useState("");
  const [color, setColor] = useState<BoardColor>("blue");

  function submit() {
    if (!title.trim()) return;
    onCreate(title, color);
    setTitle("");
    setColor("blue");
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="Criar novo quadro">
      <div className="space-y-5 p-5">
        <div
          className={cn(
            "flex h-24 items-end rounded-xl bg-gradient-to-br p-3 text-white shadow-inner",
            BOARD_SWATCH[color],
          )}
        >
          <span className="truncate text-sm font-semibold drop-shadow">
            {title.trim() || "Pré-visualização"}
          </span>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Título do quadro
          </label>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Ex.: Planejamento da semana"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Cor de fundo
          </label>
          <div className="flex flex-wrap gap-2">
            {BOARD_COLORS.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={cn(
                  "flex h-10 w-12 items-center justify-center rounded-lg shadow-sm transition hover:scale-105",
                  BOARD_SWATCH[c],
                  color === c && "ring-2 ring-slate-800 ring-offset-2",
                )}
                aria-label={`Cor ${c}`}
              >
                {color === c && <Check size={18} className="text-white drop-shadow" />}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-1">
          <button
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Cancelar
          </button>
          <button
            onClick={submit}
            disabled={!title.trim()}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Criar quadro
          </button>
        </div>
      </div>
    </Modal>
  );
}

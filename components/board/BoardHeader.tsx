"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Palette } from "lucide-react";
import type { Board, BoardColor } from "@/lib/types";
import { BOARD_COLORS, BOARD_SWATCH } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Props {
  board: Board;
  onRename: (title: string) => void;
  onColor: (color: BoardColor) => void;
}

export function BoardHeader({ board, onRename, onColor }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(board.title);
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <div className="flex items-center gap-3 px-5 py-3 backdrop-blur-sm">
      <Link
        href="/"
        className="rounded-lg bg-black/20 p-2 text-white transition hover:bg-black/30"
        aria-label="Voltar"
      >
        <ArrowLeft size={18} />
      </Link>

      {editing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => {
            onRename(draft);
            setEditing(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onRename(draft);
              setEditing(false);
            }
            if (e.key === "Escape") {
              setDraft(board.title);
              setEditing(false);
            }
          }}
          className="rounded-lg bg-white/95 px-3 py-1.5 text-lg font-bold text-slate-800 outline-none ring-2 ring-white/50"
        />
      ) : (
        <button
          onClick={() => {
            setDraft(board.title);
            setEditing(true);
          }}
          className="rounded-lg px-3 py-1.5 text-lg font-bold text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.45)] transition hover:bg-black/20"
        >
          {board.title}
        </button>
      )}

      <div className="relative">
        <button
          onClick={() => setPaletteOpen((v) => !v)}
          onBlur={() => setTimeout(() => setPaletteOpen(false), 150)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-black/20 px-3 py-2 text-sm font-medium text-white transition hover:bg-black/30"
        >
          <Palette size={16} /> Cor
        </button>
        {paletteOpen && (
          <div className="absolute left-0 top-11 z-20 grid w-44 grid-cols-4 gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
            {BOARD_COLORS.map((c) => (
              <button
                key={c}
                onMouseDown={(e) => {
                  e.preventDefault();
                  onColor(c);
                  setPaletteOpen(false);
                }}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition hover:scale-105",
                  BOARD_SWATCH[c],
                  board.color === c && "ring-2 ring-slate-800 ring-offset-1",
                )}
                aria-label={c}
              >
                {board.color === c && (
                  <Check size={15} className="text-white drop-shadow" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

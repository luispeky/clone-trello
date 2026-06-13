"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, X } from "lucide-react";

interface Props {
  onAdd: (title: string) => void;
}

export function AddListForm({ onAdd }: Props) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) ref.current?.focus();
  }, [open]);

  function submit() {
    const text = value.trim();
    if (text) {
      onAdd(text);
      setValue("");
      ref.current?.focus();
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex h-fit w-72 shrink-0 items-center gap-1.5 rounded-xl bg-black/20 px-3 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-black/30"
      >
        <Plus size={16} /> Adicionar lista
      </button>
    );
  }

  return (
    <div className="h-fit w-72 shrink-0 space-y-2 rounded-xl bg-slate-100 p-2 shadow-sm">
      <input
        ref={ref}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") submit();
          if (e.key === "Escape") {
            setOpen(false);
            setValue("");
          }
        }}
        placeholder="Título da lista…"
        className="w-full rounded-lg border border-transparent bg-white px-2.5 py-2 text-sm shadow-sm outline-none ring-2 ring-blue-400 placeholder:text-slate-400"
      />
      <div className="flex items-center gap-2">
        <button
          onClick={submit}
          className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Adicionar lista
        </button>
        <button
          onClick={() => {
            setOpen(false);
            setValue("");
          }}
          className="rounded-lg p-1.5 text-slate-500 transition hover:bg-black/10"
          aria-label="Cancelar"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}

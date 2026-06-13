"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, X } from "lucide-react";

interface Props {
  onAdd: (title: string) => void;
}

export function AddCardForm({ onAdd }: Props) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);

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
        className="flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-black/10"
      >
        <Plus size={16} /> Adicionar cartão
      </button>
    );
  }

  return (
    <div className="space-y-2">
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
          if (e.key === "Escape") {
            setOpen(false);
            setValue("");
          }
        }}
        rows={2}
        placeholder="Digite um título para este cartão…"
        className="w-full resize-none rounded-lg border border-transparent bg-white p-2.5 text-sm shadow-sm outline-none ring-2 ring-blue-400 placeholder:text-slate-400"
      />
      <div className="flex items-center gap-2">
        <button
          onClick={submit}
          className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Adicionar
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

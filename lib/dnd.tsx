"use client";

import { createContext, useContext, useMemo, useRef, useState } from "react";

export interface DragInfo {
  cardId: string;
  fromListId: string;
}

interface DndContextValue {
  dragging: DragInfo | null;
  start: (info: DragInfo) => void;
  end: () => void;
}

const DndContext = createContext<DndContextValue | null>(null);

export function DndProvider({ children }: { children: React.ReactNode }) {
  const [dragging, setDragging] = useState<DragInfo | null>(null);
  const ref = useRef<DragInfo | null>(null);

  const value = useMemo<DndContextValue>(
    () => ({
      dragging,
      start: (info) => {
        ref.current = info;
        setDragging(info);
      },
      end: () => {
        ref.current = null;
        setDragging(null);
      },
    }),
    [dragging],
  );

  return <DndContext.Provider value={value}>{children}</DndContext.Provider>;
}

export function useDnd() {
  const ctx = useContext(DndContext);
  if (!ctx) throw new Error("useDnd precisa estar dentro de <DndProvider>");
  return ctx;
}

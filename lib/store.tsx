"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Board, BoardColor, Card, Label, List } from "./types";
import { uid } from "./utils";

const STORAGE_KEY = "kanban-board:v1";

interface StoreContextValue {
  boards: Board[];
  hydrated: boolean;
  // boards
  createBoard: (title: string, color: BoardColor) => string;
  updateBoard: (boardId: string, patch: Partial<Pick<Board, "title" | "color">>) => void;
  deleteBoard: (boardId: string) => void;
  getBoard: (boardId: string) => Board | undefined;
  // lists
  addList: (boardId: string, title: string) => void;
  renameList: (boardId: string, listId: string, title: string) => void;
  deleteList: (boardId: string, listId: string) => void;
  // cards
  addCard: (boardId: string, listId: string, title: string) => void;
  updateCard: (
    boardId: string,
    listId: string,
    cardId: string,
    patch: Partial<Omit<Card, "id" | "createdAt">>,
  ) => void;
  deleteCard: (boardId: string, listId: string, cardId: string) => void;
  /** Move um cartão (entre listas e/ou reordenando). */
  moveCard: (
    boardId: string,
    cardId: string,
    fromListId: string,
    toListId: string,
    toIndex: number,
  ) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function seedBoard(): Board {
  const now = Date.now();
  const card = (title: string, labels: Label[] = []): Card => ({
    id: uid(),
    title,
    description: "",
    labels,
    dueDate: null,
    createdAt: now,
  });
  return {
    id: uid(),
    title: "Meu primeiro quadro",
    color: "blue",
    createdAt: now,
    lists: [
      {
        id: uid(),
        title: "A fazer",
        cards: [
          card("Arrastar este cartão para outra coluna", [
            { id: uid(), color: "green", text: "exemplo" },
          ]),
          card("Clicar para abrir os detalhes"),
          card("Criar uma nova lista ao lado"),
        ],
      },
      {
        id: uid(),
        title: "Em andamento",
        cards: [card("Personalizar a cor do quadro", [
          { id: uid(), color: "orange", text: "design" },
        ])],
      },
      {
        id: uid(),
        title: "Concluído",
        cards: [card("Criar o quadro 🎉")],
      },
    ],
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [boards, setBoards] = useState<Board[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const firstRun = useRef(true);

  // Carrega do localStorage uma vez (somente no cliente).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setBoards(JSON.parse(raw) as Board[]);
      } else {
        setBoards([seedBoard()]);
      }
    } catch {
      setBoards([seedBoard()]);
    }
    setHydrated(true);
  }, []);

  // Persiste a cada mudança (após a hidratação).
  useEffect(() => {
    if (!hydrated) return;
    if (firstRun.current) {
      firstRun.current = false;
      // ainda salva, garante que o seed seja gravado
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(boards));
    } catch {
      /* quota cheia ou indisponível — ignora */
    }
  }, [boards, hydrated]);

  // Helper: aplica uma transformação imutável num quadro específico.
  const mutateBoard = useCallback(
    (boardId: string, fn: (b: Board) => Board) => {
      setBoards((prev) => prev.map((b) => (b.id === boardId ? fn(b) : b)));
    },
    [],
  );

  const mutateList = useCallback(
    (boardId: string, listId: string, fn: (l: List) => List) => {
      mutateBoard(boardId, (b) => ({
        ...b,
        lists: b.lists.map((l) => (l.id === listId ? fn(l) : l)),
      }));
    },
    [mutateBoard],
  );

  const createBoard = useCallback((title: string, color: BoardColor) => {
    const id = uid();
    const board: Board = {
      id,
      title: title.trim() || "Quadro sem título",
      color,
      createdAt: Date.now(),
      lists: [],
    };
    setBoards((prev) => [...prev, board]);
    return id;
  }, []);

  const updateBoard = useCallback<StoreContextValue["updateBoard"]>(
    (boardId, patch) => {
      mutateBoard(boardId, (b) => ({ ...b, ...patch }));
    },
    [mutateBoard],
  );

  const deleteBoard = useCallback((boardId: string) => {
    setBoards((prev) => prev.filter((b) => b.id !== boardId));
  }, []);

  const getBoard = useCallback(
    (boardId: string) => boards.find((b) => b.id === boardId),
    [boards],
  );

  const addList = useCallback<StoreContextValue["addList"]>(
    (boardId, title) => {
      const list: List = { id: uid(), title: title.trim() || "Nova lista", cards: [] };
      mutateBoard(boardId, (b) => ({ ...b, lists: [...b.lists, list] }));
    },
    [mutateBoard],
  );

  const renameList = useCallback<StoreContextValue["renameList"]>(
    (boardId, listId, title) => {
      mutateList(boardId, listId, (l) => ({ ...l, title: title.trim() || l.title }));
    },
    [mutateList],
  );

  const deleteList = useCallback<StoreContextValue["deleteList"]>(
    (boardId, listId) => {
      mutateBoard(boardId, (b) => ({
        ...b,
        lists: b.lists.filter((l) => l.id !== listId),
      }));
    },
    [mutateBoard],
  );

  const addCard = useCallback<StoreContextValue["addCard"]>(
    (boardId, listId, title) => {
      const card: Card = {
        id: uid(),
        title: title.trim(),
        description: "",
        labels: [],
        dueDate: null,
        createdAt: Date.now(),
      };
      if (!card.title) return;
      mutateList(boardId, listId, (l) => ({ ...l, cards: [...l.cards, card] }));
    },
    [mutateList],
  );

  const updateCard = useCallback<StoreContextValue["updateCard"]>(
    (boardId, listId, cardId, patch) => {
      mutateList(boardId, listId, (l) => ({
        ...l,
        cards: l.cards.map((c) => (c.id === cardId ? { ...c, ...patch } : c)),
      }));
    },
    [mutateList],
  );

  const deleteCard = useCallback<StoreContextValue["deleteCard"]>(
    (boardId, listId, cardId) => {
      mutateList(boardId, listId, (l) => ({
        ...l,
        cards: l.cards.filter((c) => c.id !== cardId),
      }));
    },
    [mutateList],
  );

  const moveCard = useCallback<StoreContextValue["moveCard"]>(
    (boardId, cardId, fromListId, toListId, toIndex) => {
      mutateBoard(boardId, (b) => {
        const fromList = b.lists.find((l) => l.id === fromListId);
        const card = fromList?.cards.find((c) => c.id === cardId);
        if (!fromList || !card) return b;

        return {
          ...b,
          lists: b.lists.map((l) => {
            if (l.id === fromListId && l.id === toListId) {
              // reordenando dentro da mesma lista
              const without = l.cards.filter((c) => c.id !== cardId);
              const clamped = Math.max(0, Math.min(toIndex, without.length));
              without.splice(clamped, 0, card);
              return { ...l, cards: without };
            }
            if (l.id === fromListId) {
              return { ...l, cards: l.cards.filter((c) => c.id !== cardId) };
            }
            if (l.id === toListId) {
              const next = [...l.cards];
              const clamped = Math.max(0, Math.min(toIndex, next.length));
              next.splice(clamped, 0, card);
              return { ...l, cards: next };
            }
            return l;
          }),
        };
      });
    },
    [mutateBoard],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      boards,
      hydrated,
      createBoard,
      updateBoard,
      deleteBoard,
      getBoard,
      addList,
      renameList,
      deleteList,
      addCard,
      updateCard,
      deleteCard,
      moveCard,
    }),
    [
      boards,
      hydrated,
      createBoard,
      updateBoard,
      deleteBoard,
      getBoard,
      addList,
      renameList,
      deleteList,
      addCard,
      updateCard,
      deleteCard,
      moveCard,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore precisa estar dentro de <StoreProvider>");
  return ctx;
}

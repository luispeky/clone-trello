export type LabelColor =
  | "green"
  | "yellow"
  | "orange"
  | "red"
  | "purple"
  | "blue"
  | "sky"
  | "pink";

export interface Label {
  id: string;
  color: LabelColor;
  text: string;
}

export interface Card {
  id: string;
  title: string;
  description: string;
  labels: Label[];
  dueDate: string | null; // ISO date (yyyy-mm-dd)
  createdAt: number;
}

export interface List {
  id: string;
  title: string;
  cards: Card[];
}

/** Cores de fundo disponíveis para o quadro. */
export type BoardColor =
  | "blue"
  | "violet"
  | "emerald"
  | "rose"
  | "amber"
  | "slate"
  | "cyan"
  | "fuchsia";

export interface Board {
  id: string;
  title: string;
  color: BoardColor;
  lists: List[];
  createdAt: number;
}

export interface KanbanState {
  boards: Board[];
}

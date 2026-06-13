import type { BoardColor, LabelColor } from "./types";

/** Gradiente de fundo aplicado em cada quadro. Tons mais profundos para o texto branco sempre contrastar. */
export const BOARD_GRADIENTS: Record<BoardColor, string> = {
  blue: "from-blue-700 via-blue-800 to-indigo-900",
  violet: "from-violet-700 via-purple-800 to-fuchsia-900",
  emerald: "from-emerald-700 via-teal-800 to-green-900",
  rose: "from-rose-700 via-pink-800 to-rose-950",
  amber: "from-amber-700 via-orange-800 to-red-900",
  slate: "from-slate-700 via-slate-800 to-gray-900",
  cyan: "from-cyan-700 via-sky-800 to-blue-900",
  fuchsia: "from-fuchsia-700 via-purple-800 to-indigo-900",
};

/** Mini amostra de cor usada nos seletores e nos cards da home. */
export const BOARD_SWATCH: Record<BoardColor, string> = {
  blue: "bg-gradient-to-br from-blue-600 to-indigo-800",
  violet: "bg-gradient-to-br from-violet-600 to-fuchsia-800",
  emerald: "bg-gradient-to-br from-emerald-600 to-green-800",
  rose: "bg-gradient-to-br from-rose-600 to-pink-800",
  amber: "bg-gradient-to-br from-amber-600 to-orange-800",
  slate: "bg-gradient-to-br from-slate-700 to-gray-900",
  cyan: "bg-gradient-to-br from-cyan-600 to-blue-800",
  fuchsia: "bg-gradient-to-br from-fuchsia-600 to-indigo-800",
};

export const BOARD_COLORS: BoardColor[] = [
  "blue",
  "violet",
  "emerald",
  "rose",
  "amber",
  "slate",
  "cyan",
  "fuchsia",
];

/** Cores das etiquetas (labels) dos cartões. */
export const LABEL_CLASSES: Record<LabelColor, string> = {
  green: "bg-green-500",
  yellow: "bg-yellow-400",
  orange: "bg-orange-500",
  red: "bg-red-500",
  purple: "bg-purple-500",
  blue: "bg-blue-500",
  sky: "bg-sky-400",
  pink: "bg-pink-500",
};

export const LABEL_COLORS: LabelColor[] = [
  "green",
  "yellow",
  "orange",
  "red",
  "purple",
  "blue",
  "sky",
  "pink",
];

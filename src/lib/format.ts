export const money = (v: unknown) =>
  "$" + Number(v ?? 0).toLocaleString("es-EC", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Color de fondo determinístico para "imagen" del producto (no hay fotos en el seed)
const HUES = [
  ["#e9f7f1", "#0d7152"], ["#fdf0e7", "#b4541f"], ["#eef0fb", "#3b3a8f"],
  ["#fbeef4", "#9c2a63"], ["#eef6fb", "#1c5e86"], ["#f3f3ea", "#5a5a32"],
  ["#fbf3e6", "#9a6512"], ["#eafaf4", "#0a8f5e"],
];
export function thumb(seed: string): { bg: string; fg: string; initial: string } {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const [bg, fg] = HUES[h % HUES.length];
  return { bg, fg, initial: seed.trim().charAt(0).toUpperCase() || "·" };
}

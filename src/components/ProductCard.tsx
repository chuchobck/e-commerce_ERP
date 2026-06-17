import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { useState } from "react";
import type { Producto } from "../lib/api";
import { useCart } from "../lib/cart";
import { money, thumb } from "../lib/format";

export function ProductCard({ producto, index = 0 }: { producto: Producto; index?: number }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const t = thumb(producto.pro_nombre);
  const stock = Number(producto.stock);
  const agotado = stock <= 0;

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    if (agotado) return;
    add(producto, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.4) }}
    >
      <Link
        to={`/producto/${producto.id_producto}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card transition-shadow hover:shadow-pop"
      >
        {/* "Imagen" generada */}
        <div
          className="relative flex aspect-[4/3] items-center justify-center"
          style={{ backgroundColor: t.bg }}
        >
          <span className="font-display text-6xl font-extrabold" style={{ color: t.fg, opacity: 0.55 }}>
            {t.initial}
          </span>
          <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-ink/60 backdrop-blur">
            {producto.cat_descripcion}
          </span>
          {agotado && (
            <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-2 py-0.5 text-[10px] font-medium text-white">
              Agotado
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col p-4">
          <h3 className="line-clamp-2 text-sm font-medium leading-snug text-ink">{producto.pro_nombre}</h3>
          {producto.pro_descripcion && (
            <p className="mt-1 line-clamp-1 text-xs text-ink/45">{producto.pro_descripcion}</p>
          )}
          <div className="mt-auto flex items-end justify-between pt-3">
            <div>
              <div className="font-display text-xl font-bold tabular">{money(producto.pro_precio_venta)}</div>
              {!agotado && <div className="text-[11px] text-ink/40">{stock} disp.</div>}
            </div>
            <button
              onClick={handleAdd}
              disabled={agotado}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-all ${
                agotado
                  ? "cursor-not-allowed bg-sand text-ink/30"
                  : added
                  ? "bg-brand-500 text-white"
                  : "bg-ink text-white hover:bg-brand-600 group-hover:scale-105"
              }`}
              aria-label="Añadir al carrito"
            >
              {added ? <Check size={17} /> : <Plus size={18} />}
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

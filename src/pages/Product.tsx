import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, Minus, Plus, ShoppingBag, Check } from "lucide-react";
import { tienda } from "../lib/api";
import { useCart } from "../lib/cart";
import { money, thumb } from "../lib/format";

export function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const { data: p, isLoading, isError } = useQuery({
    queryKey: ["producto", id],
    queryFn: () => tienda.producto(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-10">
        <div className="grid animate-pulse gap-8 md:grid-cols-2">
          <div className="aspect-square rounded-2xl bg-sand" />
          <div className="space-y-4 pt-6">
            <div className="h-8 w-3/4 rounded bg-sand" />
            <div className="h-5 w-1/2 rounded bg-sand" />
            <div className="h-12 w-1/3 rounded bg-sand" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !p) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-24 text-center text-ink/50">
        <p>Producto no encontrado.</p>
        <Link to="/catalogo" className="mt-3 inline-block font-medium text-brand-600 hover:underline">Volver al catálogo</Link>
      </div>
    );
  }

  const t = thumb(p.pro_nombre);
  const stock = Number(p.stock);
  const agotado = stock <= 0;
  const precio = Number(p.pro_precio_venta);

  function handleAdd() {
    add(p!, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <button onClick={() => navigate(-1)} className="mb-6 flex items-center gap-1 text-sm text-ink/50 hover:text-ink">
        <ChevronLeft size={16} /> Volver
      </button>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Imagen */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex aspect-square items-center justify-center rounded-2xl"
          style={{ backgroundColor: t.bg }}
        >
          <span className="font-display text-[10rem] font-extrabold leading-none" style={{ color: t.fg, opacity: 0.5 }}>
            {t.initial}
          </span>
        </motion.div>

        {/* Info */}
        <div className="flex flex-col pt-2">
          <Link
            to={`/catalogo?categoria=${p.id_categoria}`}
            className="text-xs font-medium uppercase tracking-wider text-brand-600 hover:underline"
          >
            {p.cat_descripcion}
          </Link>
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight">{p.pro_nombre}</h1>
          {p.pro_descripcion && <p className="mt-3 text-ink/55">{p.pro_descripcion}</p>}

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-4xl font-extrabold tabular">{money(precio)}</span>
            <span className="text-sm text-ink/40">/ {p.unidad ?? p.fk_pro_um_venta}</span>
          </div>

          <div className="mt-2 text-sm">
            {agotado ? (
              <span className="font-medium text-red-500">Sin stock disponible</span>
            ) : (
              <span className="text-brand-600">● {stock} unidades disponibles</span>
            )}
          </div>

          {!agotado && (
            <div className="mt-7 flex items-center gap-3">
              <div className="flex items-center rounded-full border border-line bg-white">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-11 w-11 items-center justify-center text-ink/60 hover:text-ink">
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center font-medium tabular">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(stock, q + 1))} className="flex h-11 w-11 items-center justify-center text-ink/60 hover:text-ink">
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white transition-colors ${
                  added ? "bg-brand-500" : "bg-ink hover:bg-brand-600"
                }`}
              >
                {added ? <><Check size={18} /> Añadido</> : <><ShoppingBag size={18} /> Añadir al carrito</>}
              </button>
            </div>
          )}

          <div className="mt-8 rounded-xl border border-line bg-white p-4 text-sm text-ink/55">
            <div className="flex justify-between border-b border-line py-2">
              <span>Código</span><span className="tabular text-ink">{p.id_producto}</span>
            </div>
            <div className="flex justify-between py-2">
              <span>Unidad de venta</span><span className="text-ink">{p.unidad ?? p.fk_pro_um_venta}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

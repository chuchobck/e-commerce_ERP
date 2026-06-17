import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../lib/cart";
import { money, thumb } from "../lib/format";

const IVA = 0.15;

export function CartDrawer() {
  const { items, open, setOpen, setQty, remove, subtotal, count } = useCart();
  const iva = subtotal * IVA;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-bone shadow-pop"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-display text-xl font-bold">
                Tu carrito {count > 0 && <span className="text-ink/40">({count})</span>}
              </h2>
              <button onClick={() => setOpen(false)} className="rounded-full p-1.5 hover:bg-ink/5">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 text-ink/40">
                <ShoppingBag size={40} strokeWidth={1.4} />
                <p className="text-sm">Tu carrito está vacío</p>
                <button onClick={() => setOpen(false)} className="mt-1 text-sm font-medium text-brand-600 hover:underline">
                  Seguir comprando
                </button>
              </div>
            ) : (
              <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
                {items.map((it) => {
                  const t = thumb(it.nombre);
                  return (
                    <div key={it.id_producto} className="flex gap-3 rounded-lg border border-line bg-white p-3">
                      <div
                        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md font-display text-2xl font-extrabold"
                        style={{ backgroundColor: t.bg, color: t.fg }}
                      >
                        {t.initial}
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="line-clamp-2 text-sm font-medium leading-snug">{it.nombre}</h4>
                          <button onClick={() => remove(it.id_producto)} className="shrink-0 text-ink/30 hover:text-red-500">
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center rounded-full border border-line">
                            <button
                              onClick={() => setQty(it.id_producto, it.cantidad - 1)}
                              className="flex h-7 w-7 items-center justify-center text-ink/60 hover:text-ink"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-7 text-center text-sm tabular">{it.cantidad}</span>
                            <button
                              onClick={() => setQty(it.id_producto, it.cantidad + 1)}
                              className="flex h-7 w-7 items-center justify-center text-ink/60 hover:text-ink"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <span className="font-display text-sm font-bold tabular">{money(it.precio * it.cantidad)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-line px-5 py-4">
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-ink/60">
                    <span>Subtotal</span>
                    <span className="tabular">{money(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-ink/60">
                    <span>IVA (15%)</span>
                    <span className="tabular">{money(iva)}</span>
                  </div>
                  <div className="flex justify-between pt-1 font-display text-lg font-bold">
                    <span>Total</span>
                    <span className="tabular">{money(subtotal + iva)}</span>
                  </div>
                </div>
                <Link
                  to="/checkout"
                  onClick={() => setOpen(false)}
                  className="mt-4 flex w-full items-center justify-center rounded-full bg-ink py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
                >
                  Finalizar pedido
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

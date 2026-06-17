import { Link, useLocation, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Package } from "lucide-react";
import { money } from "../lib/format";
import type { PedidoResult } from "../lib/api";

export function Confirmation() {
  const { id } = useParams();
  const { state } = useLocation();
  const pedido = state as PedidoResult | null;

  return (
    <div className="mx-auto max-w-lg px-5 py-16 text-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-50 text-brand-500"
      >
        <CheckCircle2 size={44} strokeWidth={1.6} />
      </motion.div>

      <h1 className="mt-6 font-display text-3xl font-extrabold">¡Pedido confirmado!</h1>
      <p className="mt-2 text-ink/55">
        Gracias{pedido?.cliente ? `, ${pedido.cliente}` : ""}. Tu pedido fue registrado y un asesor lo confirmará pronto.
      </p>

      <div className="mt-8 rounded-xl border border-line bg-white p-6 text-left">
        <div className="flex items-center gap-3 border-b border-line pb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sand text-ink/60">
            <Package size={20} />
          </div>
          <div>
            <div className="text-xs text-ink/45">N° de pedido</div>
            <div className="font-display text-lg font-bold tabular">{id}</div>
          </div>
        </div>

        {pedido && (
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-ink/55">Comprobante (SRI)</dt><dd className="tabular">{pedido.numero_sri}</dd></div>
            <div className="flex justify-between"><dt className="text-ink/55">Subtotal</dt><dd className="tabular">{money(pedido.subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-ink/55">IVA</dt><dd className="tabular">{money(pedido.iva)}</dd></div>
            <div className="flex justify-between border-t border-line pt-2 font-display text-base font-bold">
              <dt>Total</dt><dd className="tabular">{money(pedido.total)}</dd>
            </div>
          </dl>
        )}
      </div>

      <Link
        to="/catalogo"
        className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
      >
        Seguir comprando
      </Link>
    </div>
  );
}

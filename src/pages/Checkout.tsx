import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ChevronLeft, Loader2 } from "lucide-react";
import { tienda } from "../lib/api";
import { useCart } from "../lib/cart";
import { money, thumb } from "../lib/format";

const IVA = 0.15;

interface Ciudad { id_ciudad: string; ciu_descripcion: string }

export function Checkout() {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const iva = subtotal * IVA;

  const [form, setForm] = useState({
    nombre: "", ruc_ced: "", celular: "", email: "", direccion: "", id_ciudad: "", tipo: "NAT" as "NAT" | "JUR",
  });
  const [forma, setForma] = useState("EFE");
  const [error, setError] = useState("");

  const { data: ciudades } = useQuery<Ciudad[]>({ queryKey: ["ciudades"], queryFn: tienda.ciudades });

  const checkout = useMutation({
    mutationFn: () =>
      tienda.checkout({
        cliente: { ...form, email: form.email || null },
        forma_pago: forma,
        items: items.map((i) => ({
          id_producto: i.id_producto,
          cantidad: i.cantidad,
          precio_unit: i.precio,
          id_unidad_medida: i.id_unidad_medida,
        })),
      }),
    onSuccess: (res) => {
      clear();
      navigate(`/pedido/${res.pedido.id_factura}`, { state: res.pedido });
    },
    onError: (err: any) => setError(err.response?.data?.error ?? "No se pudo crear el pedido"),
  });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    checkout.mutate();
  }

  if (items.length === 0 && !checkout.isPending) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <h1 className="font-display text-2xl font-bold">Tu carrito está vacío</h1>
        <Link to="/catalogo" className="mt-4 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-brand-600">
          Ir al catálogo
        </Link>
      </div>
    );
  }

  const inputCls = "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-400";

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <Link to="/catalogo" className="mb-6 flex items-center gap-1 text-sm text-ink/50 hover:text-ink">
        <ChevronLeft size={16} /> Seguir comprando
      </Link>
      <h1 className="mb-7 font-display text-3xl font-bold">Finalizar pedido</h1>

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* ── Formulario ─────────────────────────────────── */}
        <form onSubmit={submit} className="space-y-5">
          <section className="rounded-xl border border-line bg-white p-5">
            <h2 className="mb-4 font-display text-lg font-bold">Datos del cliente</h2>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-ink/55">Nombre / Razón social *</label>
                <input className={inputCls} required value={form.nombre} onChange={(e) => set("nombre", e.target.value)} maxLength={80} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink/55">Cédula / RUC *</label>
                <input className={inputCls} required value={form.ruc_ced} onChange={(e) => set("ruc_ced", e.target.value)} maxLength={13} placeholder="10 o 13 dígitos" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink/55">Tipo *</label>
                <select className={inputCls} value={form.tipo} onChange={(e) => set("tipo", e.target.value)}>
                  <option value="NAT">Persona Natural</option>
                  <option value="JUR">Persona Jurídica</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink/55">Celular *</label>
                <input className={inputCls} required value={form.celular} onChange={(e) => set("celular", e.target.value)} maxLength={10} placeholder="09xxxxxxxx" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink/55">Email</label>
                <input type="email" className={inputCls} value={form.email} onChange={(e) => set("email", e.target.value)} maxLength={80} />
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-line bg-white p-5">
            <h2 className="mb-4 font-display text-lg font-bold">Entrega</h2>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-ink/55">Dirección *</label>
                <input className={inputCls} required value={form.direccion} onChange={(e) => set("direccion", e.target.value)} maxLength={120} />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-ink/55">Ciudad *</label>
                <select className={inputCls} required value={form.id_ciudad} onChange={(e) => set("id_ciudad", e.target.value)}>
                  <option value="">— Seleccionar ciudad —</option>
                  {ciudades?.map((c) => (
                    <option key={c.id_ciudad} value={c.id_ciudad}>{c.ciu_descripcion}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-line bg-white p-5">
            <h2 className="mb-4 font-display text-lg font-bold">Forma de pago</h2>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { id: "EFE", label: "Efectivo" },
                { id: "TAR", label: "Tarjeta" },
                { id: "CHE", label: "Cheque" },
                { id: "CRE", label: "Crédito directo" },
              ].map((f) => (
                <button
                  type="button"
                  key={f.id}
                  onClick={() => setForma(f.id)}
                  className={`rounded-lg border px-4 py-3 text-sm font-medium transition-colors ${
                    forma === f.id ? "border-brand-500 bg-brand-50 text-brand-700" : "border-line bg-white text-ink/70 hover:border-ink/30"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </section>

          {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        </form>

        {/* ── Resumen ────────────────────────────────────── */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-line bg-white p-5">
            <h2 className="mb-4 font-display text-lg font-bold">Tu pedido</h2>
            <div className="max-h-64 space-y-3 overflow-y-auto">
              {items.map((it) => {
                const t = thumb(it.nombre);
                return (
                  <div key={it.id_producto} className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md font-display text-lg font-extrabold" style={{ backgroundColor: t.bg, color: t.fg }}>
                      {t.initial}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">{it.nombre}</div>
                      <div className="text-xs text-ink/45">{it.cantidad} × {money(it.precio)}</div>
                    </div>
                    <div className="text-sm font-medium tabular">{money(it.precio * it.cantidad)}</div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 space-y-1 border-t border-line pt-4 text-sm">
              <div className="flex justify-between text-ink/55"><span>Subtotal</span><span className="tabular">{money(subtotal)}</span></div>
              <div className="flex justify-between text-ink/55"><span>IVA (15%)</span><span className="tabular">{money(iva)}</span></div>
              <div className="flex justify-between pt-1 font-display text-xl font-bold"><span>Total</span><span className="tabular">{money(subtotal + iva)}</span></div>
            </div>
            <button
              onClick={submit}
              disabled={checkout.isPending}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-60"
            >
              {checkout.isPending && <Loader2 size={16} className="animate-spin" />}
              Confirmar pedido
            </button>
            <p className="mt-3 text-center text-xs text-ink/40">
              Tu pedido se registra y será confirmado por un asesor.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

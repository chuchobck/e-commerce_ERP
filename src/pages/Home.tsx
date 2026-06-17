import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight, Truck, ShieldCheck, Tag } from "lucide-react";
import { tienda } from "../lib/api";
import { ProductCard } from "../components/ProductCard";

export function Home() {
  const { data: cats } = useQuery({ queryKey: ["categorias"], queryFn: tienda.categorias });
  const { data: destacados } = useQuery({
    queryKey: ["destacados"],
    queryFn: () => tienda.productos({ limit: 8, orden: "nombre" }),
  });

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink text-bone">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-brand-400/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 md:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="inline-block rounded-full border border-bone/20 px-3 py-1 text-xs font-medium uppercase tracking-wider text-bone/70">
              Distribuidora Cóndor
            </span>
            <h1 className="mt-5 font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Todo para tu negocio,<br />
              <span className="text-brand-200">a un solo clic.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-bone/60">
              Miles de productos al por mayor y menor con entrega directa. Precios claros, stock real, pedido en minutos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/catalogo"
                className="group flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-400"
              >
                Ver catálogo
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Garantías ─────────────────────────────────────── */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px px-5 py-8 sm:grid-cols-3">
          {[
            { icon: Truck, t: "Entrega directa", d: "A bodega o domicilio" },
            { icon: ShieldCheck, t: "Stock verificado", d: "Disponibilidad en tiempo real" },
            { icon: Tag, t: "Precios mayoristas", d: "Mejores precios por volumen" },
          ].map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.t} className="flex items-center gap-3 px-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Icon size={20} />
                </div>
                <div>
                  <div className="text-sm font-semibold">{f.t}</div>
                  <div className="text-xs text-ink/45">{f.d}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Categorías ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="font-display text-2xl font-bold">Categorías</h2>
          <Link to="/catalogo" className="text-sm font-medium text-brand-600 hover:underline">Ver todo</Link>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {cats?.slice(0, 14).map((c) => (
            <Link
              key={c.id_categoria}
              to={`/catalogo?categoria=${c.id_categoria}`}
              className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:border-brand-400 hover:text-brand-700"
            >
              {c.cat_descripcion}
              <span className="ml-1.5 text-xs text-ink/35">{c.num_productos}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Destacados ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 pb-16">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="font-display text-2xl font-bold">Productos destacados</h2>
          <Link to="/catalogo" className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline">
            Explorar catálogo <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {destacados?.data.map((p, i) => (
            <ProductCard key={p.id_producto} producto={p} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}

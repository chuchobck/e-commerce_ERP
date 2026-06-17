import { useSearchParams } from "react-router-dom";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, SlidersHorizontal, Inbox } from "lucide-react";
import { tienda } from "../lib/api";
import { ProductCard } from "../components/ProductCard";

export function Catalog() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const categoria = params.get("categoria") ?? "";
  const orden = params.get("orden") ?? "nombre";
  const page = Math.max(1, parseInt(params.get("page") ?? "1"));

  const { data: cats } = useQuery({ queryKey: ["categorias"], queryFn: tienda.categorias });
  const { data, isLoading } = useQuery({
    queryKey: ["catalogo", q, categoria, orden, page],
    queryFn: () => tienda.productos({ q: q || undefined, categoria: categoria || undefined, orden, page, limit: 24 }),
    placeholderData: keepPreviousData,
  });

  function update(patch: Record<string, string>) {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    if (!("page" in patch)) next.set("page", "1");
    setParams(next);
  }

  const meta = data?.meta;
  const activeCat = cats?.find((c) => c.id_categoria === categoria);

  return (
    <div className="mx-auto max-w-7xl px-5 py-8">
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* ── Sidebar categorías ─────────────────────────── */}
        <aside className="lg:w-56 lg:shrink-0">
          <div className="flex items-center gap-2 pb-3 text-sm font-semibold text-ink/50">
            <SlidersHorizontal size={15} /> Categorías
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar lg:flex-col lg:gap-0.5 lg:overflow-visible">
            <button
              onClick={() => update({ categoria: "" })}
              className={`shrink-0 rounded-lg px-3 py-2 text-left text-sm transition-colors lg:w-full ${
                !categoria ? "bg-ink text-white" : "text-ink/70 hover:bg-ink/5"
              }`}
            >
              Todos
            </button>
            {cats?.map((c) => (
              <button
                key={c.id_categoria}
                onClick={() => update({ categoria: c.id_categoria })}
                className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors lg:w-full ${
                  categoria === c.id_categoria ? "bg-ink text-white" : "text-ink/70 hover:bg-ink/5"
                }`}
              >
                <span className="whitespace-nowrap">{c.cat_descripcion}</span>
                <span className={categoria === c.id_categoria ? "text-white/50" : "text-ink/30"}>{c.num_productos}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* ── Resultados ─────────────────────────────────── */}
        <div className="flex-1">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="font-display text-3xl font-bold">
                {q ? `"${q}"` : activeCat ? activeCat.cat_descripcion : "Catálogo"}
              </h1>
              {meta && <p className="mt-1 text-sm text-ink/45">{meta.total.toLocaleString("es-EC")} productos</p>}
            </div>
            <select
              value={orden}
              onChange={(e) => update({ orden: e.target.value })}
              className="rounded-full border border-line bg-white px-4 py-2 text-sm outline-none focus:border-brand-400"
            >
              <option value="nombre">Nombre A–Z</option>
              <option value="precio_asc">Precio: menor a mayor</option>
              <option value="precio_desc">Precio: mayor a menor</option>
            </select>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="aspect-[4/5] animate-pulse rounded-xl bg-sand" />
              ))}
            </div>
          ) : data && data.data.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {data.data.map((p, i) => (
                <ProductCard key={p.id_producto} producto={p} index={i} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 py-24 text-ink/40">
              <Inbox size={36} strokeWidth={1.4} />
              <p className="text-sm">No se encontraron productos</p>
            </div>
          )}

          {/* Paginación */}
          {meta && meta.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                disabled={page <= 1}
                onClick={() => update({ page: String(page - 1) })}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white disabled:opacity-30 enabled:hover:border-ink/30"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="px-3 text-sm tabular text-ink/60">
                {meta.page} / {meta.totalPages}
              </span>
              <button
                disabled={page >= meta.totalPages}
                onClick={() => update({ page: String(page + 1) })}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white disabled:opacity-30 enabled:hover:border-ink/30"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

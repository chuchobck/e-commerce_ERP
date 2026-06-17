import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Search } from "lucide-react";
import { useState } from "react";
import { useCart } from "../lib/cart";

export function Navbar() {
  const { count, setOpen } = useCart();
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  function search(e: React.FormEvent) {
    e.preventDefault();
    navigate(`/catalogo?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bone/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-5">
        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 font-display text-lg font-extrabold text-white">
            C
          </div>
          <div className="leading-none">
            <div className="font-display text-lg font-bold tracking-tight">Cóndor</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-ink/40">Tienda en línea</div>
          </div>
        </Link>

        {/* Búsqueda */}
        <form onSubmit={search} className="relative ml-2 hidden flex-1 md:block">
          <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/35" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar productos…"
            className="w-full rounded-full border border-line bg-white py-2.5 pl-11 pr-4 text-sm outline-none transition-colors focus:border-brand-400"
          />
        </form>

        <nav className="ml-auto flex items-center gap-1 text-sm">
          <Link to="/catalogo" className="hidden rounded-full px-3.5 py-2 font-medium text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink sm:block">
            Catálogo
          </Link>

          {/* Carrito */}
          <button
            onClick={() => setOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5"
            aria-label="Abrir carrito"
          >
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-semibold text-white">
                {count}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}

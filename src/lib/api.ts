import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "/api",
  headers: { "Content-Type": "application/json" },
});

// ── Tipos ─────────────────────────────────────────────────────────
export interface Producto {
  id_producto: string;
  pro_nombre: string;
  pro_descripcion: string | null;
  pro_precio_venta: string | number;
  id_categoria: string;
  cat_descripcion: string;
  fk_pro_um_venta: string;
  unidad?: string;
  stock: string | number;
}

export interface Categoria {
  id_categoria: string;
  cat_descripcion: string;
  num_productos: number;
}

export interface Paginated<T> {
  data: T[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}

export interface CheckoutPayload {
  cliente: {
    nombre: string;
    ruc_ced: string;
    celular: string;
    email?: string | null;
    direccion: string;
    id_ciudad: string;
    tipo: "JUR" | "NAT";
  };
  forma_pago: string;
  items: { id_producto: string; cantidad: number; precio_unit: number; id_unidad_medida: string }[];
}

export interface PedidoResult {
  id_factura: string;
  numero_sri: string;
  subtotal: number;
  iva: number;
  total: number;
  cliente: string;
}

// ── Endpoints tienda ──────────────────────────────────────────────
export const tienda = {
  categorias: () => api.get<Categoria[]>("/tienda/categorias").then((r) => r.data),
  productos: (params: Record<string, unknown>) =>
    api.get<Paginated<Producto>>("/tienda/productos", { params }).then((r) => r.data),
  producto: (id: string) => api.get<Producto>(`/tienda/productos/${id}`).then((r) => r.data),
  checkout: (payload: CheckoutPayload) =>
    api.post<{ message: string; pedido: PedidoResult }>("/tienda/checkout", payload).then((r) => r.data),
  // ciudades para el formulario de checkout (reutiliza el endpoint core)
  ciudades: () => api.get("/core/ciudades", { params: { limit: 100 } }).then((r) => r.data.data),
};

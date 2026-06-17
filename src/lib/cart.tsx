import { createContext, useContext, useEffect, useReducer, useState, ReactNode } from "react";
import type { Producto } from "./api";

export interface CartItem {
  id_producto: string;
  nombre: string;
  precio: number;
  unidad: string;
  id_unidad_medida: string;
  cantidad: number;
  stock: number;
}

type Action =
  | { type: "ADD"; producto: Producto; cantidad?: number }
  | { type: "SET_QTY"; id: string; cantidad: number }
  | { type: "REMOVE"; id: string }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; items: CartItem[] };

function reducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case "HYDRATE":
      return action.items;
    case "ADD": {
      const p = action.producto;
      const stock = Number(p.stock);
      const exist = state.find((i) => i.id_producto === p.id_producto);
      if (exist) {
        return state.map((i) =>
          i.id_producto === p.id_producto
            ? { ...i, cantidad: Math.min(stock || Infinity, i.cantidad + (action.cantidad ?? 1)) }
            : i
        );
      }
      return [
        ...state,
        {
          id_producto: p.id_producto,
          nombre: p.pro_nombre,
          precio: Number(p.pro_precio_venta),
          unidad: p.unidad ?? p.fk_pro_um_venta,
          id_unidad_medida: p.fk_pro_um_venta,
          cantidad: action.cantidad ?? 1,
          stock,
        },
      ];
    }
    case "SET_QTY":
      return state.map((i) =>
        i.id_producto === action.id ? { ...i, cantidad: Math.max(1, action.cantidad) } : i
      );
    case "REMOVE":
      return state.filter((i) => i.id_producto !== action.id);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

interface CartState {
  items: CartItem[];
  add: (p: Producto, cantidad?: number) => void;
  setQty: (id: string, cantidad: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
}

const CartContext = createContext<CartState>(null!);
const KEY = "condor_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [open, setOpen] = useState(false);

  // Hidratar desde localStorage al montar
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) dispatch({ type: "HYDRATE", items: JSON.parse(raw) });
    } catch { /* ignore */ }
  }, []);

  // Persistir
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const count = items.reduce((s, i) => s + i.cantidad, 0);
  const subtotal = items.reduce((s, i) => s + i.precio * i.cantidad, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        add: (p, cantidad) => { dispatch({ type: "ADD", producto: p, cantidad }); setOpen(true); },
        setQty: (id, cantidad) => dispatch({ type: "SET_QTY", id, cantidad }),
        remove: (id) => dispatch({ type: "REMOVE", id }),
        clear: () => dispatch({ type: "CLEAR" }),
        count,
        subtotal,
        open,
        setOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);

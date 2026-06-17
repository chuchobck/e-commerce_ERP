# Cóndor — Tienda en línea (E-commerce)

Storefront público del sistema COMERCIAL. Consume **el mismo backend** (`comercial-api`)
que el backoffice. React 18 + Vite + TypeScript + Tailwind + TanStack Query + Framer Motion.

---

## 🚀 Arranque

```bash
npm install
npm run dev        # → http://localhost:5174
```

> Requiere el backend corriendo en `:3001` (Vite hace proxy de `/api`).
> Y requiere que la base tenga datos — corre tu `seeder_comercial_v2.py` primero.

Los 3 procesos en paralelo:
```
comercial-api    → :3001   (backend / API)
comercial-web    → :5173   (backoffice / admin)
comercial-shop   → :5174   (tienda / clientes)   ← este
```

---

## 🛒 Qué hace

| Página | Ruta | Descripción |
|--------|------|-------------|
| Home | `/` | Hero, categorías, productos destacados |
| Catálogo | `/catalogo` | Grid con filtro por categoría, búsqueda, orden, paginación |
| Producto | `/producto/:id` | Detalle + selector de cantidad + añadir al carrito |
| Checkout | `/checkout` | Formulario de cliente + entrega + pago |
| Confirmación | `/pedido/:id` | Resumen del pedido creado |

**Carrito**: estado global (Context) persistido en `localStorage`, drawer lateral
animado, contador en la barra, control de cantidades.

---

## 🔌 Endpoints que consume (módulo `tienda` del backend)

Se agregó un módulo `tienda` al backend — **público, sin auth**:

| Método | Endpoint | Para qué |
|--------|----------|----------|
| GET | `/api/tienda/categorias` | Categorías con conteo de productos |
| GET | `/api/tienda/productos` | Catálogo (solo `ACT`, con stock real) |
| GET | `/api/tienda/productos/:id` | Detalle de producto |
| POST | `/api/tienda/checkout` | Crea el pedido |

### Flujo del checkout (importante)

El checkout NO toca stock directamente. Hace, dentro de una transacción Prisma:

1. Busca el cliente por cédula/RUC; si no existe, lo crea (namespace `WC#####`).
2. Toma el primer vendedor activo como "canal web".
3. Crea la **factura en estado `ABI`** (abierta) con serie SRI `009-001-*`.
4. Crea el `factura_det` con las líneas del carrito.

La factura entra como pedido pendiente. **El backoffice la aprueba** (estado `APR`),
y ahí es donde tus Stored Procedures disparan el movimiento de inventario. Así la
tienda y el ERP quedan desacoplados de forma limpia:

```
TIENDA  →  factura ABI (pedido)  →  BACKOFFICE aprueba  →  factura APR + stock
```

IDs en namespace propio (`W######` facturas, `WC#####` clientes, serie SRI `009-001`)
para no colisionar con los datos del seeder.

---

## 🎨 Notas de diseño

- Las fotos de producto se generan con un color + inicial determinístico (el seeder
  no incluye imágenes). Si luego agregas una columna `pro_imagen_url`, se reemplaza
  fácil en `ProductCard` y `Product`.
- Tipografías: Bricolage Grotesque (display), Hanken Grotesk (texto), JetBrains Mono
  (precios). Acento verde (`brand`) para coherencia con el backoffice.

---

## ⚠️ Antes de usar

El checkout asume que existen en la base:
- Al menos **un vendedor activo** (el seeder crea 500 ✓)
- Las **formas de pago** EFE / TAR / CHE / CRE (el seeder las crea ✓)
- **Ciudades** para el selector de entrega (el seeder crea 99 ✓)

Todo eso lo cubre tu `seeder_comercial_v2.py`, así que basta con correrlo.

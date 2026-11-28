import type { Cliente } from "@/types/cliente";
import type { Producto } from "@/types/producto";

// ---- Lo que devuelve la API ----
export interface DetalleFactura {
  id: number;
  productoId: number;
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
  iva: number;
  subtotal: number;
  importeIVA: number;
}

export interface Factura {
  id: number;
  numero: string;
  clienteId: number;
  clienteNombre: string;
  fechaEmision: string;
  subtotal: number;
  totalIVA: number;
  total: number;
  nota: string | null;
  metodoPago: string;
  activa: boolean;
  detalles: DetalleFactura[];
}

// Versión corta para los listados
export interface FacturaResumen {
  id: number;
  numero: string;
  clienteNombre: string;
  fechaEmision: string;
  total: number;
  metodoPago: string;
  activa: boolean;
}

//---- Lo que se envía para emitir una factura ----
// Nunca se envían precios ni totales: los calcula el servidor.
export interface ItemFacturaCrear {
  productoId: number;
  cantidad: number;
}

export interface FacturaCrear {
  clienteId: number;
  metodoPago: string;
  nota: string | null;
  items: ItemFacturaCrear[];
}

// ---- El borrador (solo existe en la app) ----
export interface ItemBorrador {
  producto: Producto;
  cantidad: number;
}

export interface BorradorFactura {
  cliente: Cliente | null;
  items: ItemBorrador[];
  metodoPago: string;
  nota: string;
}

export interface TotalesFactura {
  subtotal: number;
  totalIVA: number;
  total: number;
}

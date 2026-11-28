import type { Cliente } from "@/types/cliente";
import type { BorradorFactura } from "@/types/factura";
import type { Producto } from "@/types/producto";
import { create } from "zustand";

interface AccionesBorrador {
  elegirCliente: (cliente: Cliente) => void;
  agregarProducto: (producto: Producto) => void;
  cambiarCantidad: (productoId: number, cantidad: number) => void;
  quitarProducto: (productoId: number) => void;
  elegirMetodoPago: (metodoPago: string) => void;
  cambiarNota: (nota: string) => void;
  limpiar: () => void;
}

const borradorVacio: BorradorFactura = {
  cliente: null,
  items: [],
  metodoPago: "",
  nota: "",
};

export const useFacturaBorrador = create<BorradorFactura & AccionesBorrador>(
  (set) => ({
    ...borradorVacio,

    elegirCliente: (cliente) => set({ cliente }),

    // Si el producto ya está en el borrador, suma una unidad; si no, lo agrega
    agregarProducto: (producto) =>
      set((estado) => {
        const yaEsta = estado.items.some(
          (item) => item.producto.id === producto.id,
        );

        return {
          items: yaEsta
            ? estado.items.map((item) =>
                item.producto.id === producto.id
                  ? { ...item, cantidad: item.cantidad + 1 }
                  : item,
              )
            : [...estado.items, { producto, cantidad: 1 }],
        };
      }),

    // La cantidad mínima es 1; para sacar un producto está quitarProducto
    cambiarCantidad: (productoId, cantidad) =>
      set((estado) => ({
        items: estado.items.map((item) =>
          item.producto.id === productoId
            ? { ...item, cantidad: Math.max(1, cantidad) }
            : item,
        ),
      })),

    quitarProducto: (productoId) =>
      set((estado) => ({
        items: estado.items.filter((item) => item.producto.id !== productoId),
      })),

    elegirMetodoPago: (metodoPago) => set({ metodoPago }),

    cambiarNota: (nota) => set({ nota }),

    limpiar: () => set(borradorVacio),
  }),
);

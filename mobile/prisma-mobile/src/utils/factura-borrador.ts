import type {
    BorradorFactura,
    FacturaCrear,
    ItemBorrador,
    TotalesFactura,
} from "@/types/factura";

const redondear = (valor: number) =>
  Math.round((valor + Number.EPSILON) * 100) / 100;

export function calcularLinea(item: ItemBorrador) {
  const subtotal = redondear(item.cantidad * item.producto.precio);
  const importeIVA = redondear((subtotal * item.producto.iva) / 100);
  return { subtotal, importeIVA };
}

export function calcularTotales(items: ItemBorrador[]): TotalesFactura {
  const lineas = items.map(calcularLinea);
  const subtotal = redondear(
    lineas.reduce((suma, linea) => suma + linea.subtotal, 0),
  );
  const totalIVA = redondear(
    lineas.reduce((suma, linea) => suma + linea.importeIVA, 0),
  );

  return { subtotal, totalIVA, total: redondear(subtotal + totalIVA) };
}

export function validarBorrador(borrador: BorradorFactura): string | null {
  if (borrador.cliente === null) return "Elegí un cliente";
  if (borrador.items.length === 0) return "Agregá al menos un producto";
  if (borrador.metodoPago === "") return "Elegí un método de pago";
  return null;
}

export function aFacturaCrear(borrador: BorradorFactura): FacturaCrear | null {
  if (validarBorrador(borrador) !== null || borrador.cliente === null) {
    return null;
  }

  return {
    clienteId: borrador.cliente.id,
    metodoPago: borrador.metodoPago,
    nota: borrador.nota.trim() === "" ? null : borrador.nota.trim(),
    items: borrador.items.map((item) => ({
      productoId: item.producto.id,
      cantidad: item.cantidad,
    })),
  };
}

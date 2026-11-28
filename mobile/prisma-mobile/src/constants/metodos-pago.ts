import type { Opcion } from "@/types/comun";

export const METODOS_PAGO = [
  "Efectivo",
  "Tarjeta de débito",
  "Tarjeta de crédito",
  "Transferencia",
  "Cheque",
] as const;

export const OPCIONES_PAGO: Opcion[] = METODOS_PAGO.map((metodo) => ({
  valor: metodo,
  etiqueta: metodo,
}));

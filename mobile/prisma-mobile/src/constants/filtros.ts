import type { EstadoFactura, EstadoFiltro, Opcion } from "@/types/comun";

export const FILTROS_ESTADO: Opcion<EstadoFiltro>[] = [
  { valor: "activos", etiqueta: "Activos" },
  { valor: "inactivos", etiqueta: "Inactivos" },
  { valor: "todos", etiqueta: "Todos" },
];

export const FILTROS_FACTURA: Opcion<EstadoFactura>[] = [
  { valor: "activas", etiqueta: "Activas" },
  { valor: "anuladas", etiqueta: "Anuladas" },
  { valor: "todas", etiqueta: "Todas" },
];

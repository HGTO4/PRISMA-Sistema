export type EstadoFiltro = "activos" | "inactivos" | "todos";

export type EstadoFactura = "activas" | "anuladas" | "todas";

export interface Opcion<T extends string = string> {
  valor: T;
  etiqueta: string;
}

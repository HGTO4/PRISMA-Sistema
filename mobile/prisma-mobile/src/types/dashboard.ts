import type { FacturaResumen } from "@/types/factura";

export interface Dashboard {
  clientesActivos: number;
  productosActivos: number;
  facturasActivas: number;
  facturasAnuladas: number;
  totalFacturado: number;
  ultimasFacturas: FacturaResumen[];
}

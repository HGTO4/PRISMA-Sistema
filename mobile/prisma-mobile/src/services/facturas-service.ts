import type { EstadoFactura } from "@/types/comun";
import type { Factura, FacturaCrear, FacturaResumen } from "@/types/factura";
import { api } from "./api-client";

export const facturaService = {
  listar: (estado: EstadoFactura = "activas", buscar = "") => {
    const params = new URLSearchParams({ estado });
    if (buscar.trim()) {
      params.set("buscar", buscar.trim());
    }

    return api.get<FacturaResumen[]>(`/api/facturas?${params.toString()}`);
  },

  obtener: (id: number) => api.get<Factura>(`/api/facturas/${id}`),

  crear: (datos: FacturaCrear) => api.post<Factura>("/api/facturas", datos),

  anular: (id: number) => api.post<void>(`/api/facturas/${id}/anular`),
};

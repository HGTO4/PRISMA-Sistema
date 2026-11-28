import { useInvalidar } from "@/hooks/use-invalidar";
import { facturaService } from "@/services/facturas-service";
import type { EstadoFactura } from "@/types/comun";
import type { FacturaCrear } from "@/types/factura";
import { useMutation, useQuery } from "@tanstack/react-query";

export function useFacturas(estado: EstadoFactura = "activas", buscar = "") {
  return useQuery({
    queryKey: ["facturas", estado, buscar],
    queryFn: () => facturaService.listar(estado, buscar),
  });
}

export function useFactura(id: number) {
  return useQuery({
    queryKey: ["facturas", "detalle", id],
    queryFn: () => facturaService.obtener(id),
  });
}

export function useCrearFactura() {
  const invalidar = useInvalidar("facturas");

  return useMutation({
    mutationFn: (datos: FacturaCrear) => facturaService.crear(datos),
    onSuccess: invalidar,
  });
}

export function useAnularFactura() {
  const invalidar = useInvalidar("facturas");

  return useMutation({
    mutationFn: (id: number) => facturaService.anular(id),
    onSuccess: invalidar,
  });
}

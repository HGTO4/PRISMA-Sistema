import { useFacturaBorrador } from "@/store/factura-borrador-store";
import { router } from "expo-router";

export function useNuevaFactura() {
  const limpiarBorrador = useFacturaBorrador((estado) => estado.limpiar);

  return () => {
    limpiarBorrador();
    router.push("/facturas/nueva/cliente");
  };
}

import { FacturaDetalleScreen } from "@/screens/factura-detalle-screen";
import { useLocalSearchParams } from "expo-router";

export default function FacturaDetalle() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <FacturaDetalleScreen id={Number(id)} />;
}

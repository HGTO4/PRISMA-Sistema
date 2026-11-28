import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { DetalleFactura } from "@/types/factura";
import { formatearMoneda } from "@/utils/formato";
import { StyleSheet, Text, View } from "react-native";

interface DetalleFacturaFilaProps {
  detalle: DetalleFactura;
}

export function DetalleFacturaFila({ detalle }: DetalleFacturaFilaProps) {
  const theme = useTheme();

  return (
    <View style={styles.fila}>
      <View style={styles.textos}>
        <Text
          style={[styles.descripcion, { color: theme.text }]}
          numberOfLines={1}
        >
          {detalle.descripcion}
        </Text>
        <Text style={{ color: theme.textSecondary }}>
          {detalle.cantidad} × {formatearMoneda(detalle.precioUnitario)} · IVA{" "}
          {detalle.iva}%
        </Text>
      </View>

      <Text style={[styles.subtotal, { color: theme.text }]}>
        {formatearMoneda(detalle.subtotal)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.two,
  },
  textos: { flex: 1, marginRight: Spacing.two },
  descripcion: { fontSize: 16, fontWeight: "600" },
  subtotal: { fontSize: 16, fontWeight: "600" },
});

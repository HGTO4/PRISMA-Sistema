import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { FacturaResumen } from "@/types/factura";
import { formatearMoneda } from "@/utils/formato";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface FacturaCardProps {
  factura: FacturaResumen;
  onPress?: () => void;
}

export function FacturaCard({ factura, onPress }: FacturaCardProps) {
  const theme = useTheme();
  const fecha = new Date(factura.fechaEmision).toLocaleDateString("es-AR");

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.backgroundElement, borderColor: theme.border },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.fila}>
        <Text style={[styles.numero, { color: theme.text }]}>
          N° {factura.numero}
        </Text>
        <Text style={[styles.total, { color: theme.text }]}>
          {formatearMoneda(factura.total)}
        </Text>
      </View>

      <Text style={{ color: theme.text }} numberOfLines={1}>
        {factura.clienteNombre}
      </Text>

      <View style={styles.fila}>
        <Text style={[styles.detalle, { color: theme.textSecondary }]}>
          {fecha} · {factura.metodoPago}
        </Text>

        {!factura.activa ? (
          <Text
            style={[
              styles.badge,
              { color: theme.danger, backgroundColor: theme.dangerSoft },
            ]}
          >
            Anulada
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Spacing.three,
    borderWidth: 1,
    padding: Spacing.three,
    marginBottom: Spacing.three,
    gap: Spacing.one,
  },
  fila: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  numero: { fontSize: 17, fontWeight: "700" },
  total: { fontSize: 17, fontWeight: "700" },
  detalle: { fontSize: 14 },
  badge: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    borderRadius: Spacing.three,
    overflow: "hidden",
    fontSize: 12,
    fontWeight: "600",
  },
  pressed: { opacity: 0.7 },
});

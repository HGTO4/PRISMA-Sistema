import { Boton } from "@/components/boton";
import { SelectorCantidad } from "@/components/selector-cantidad";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { Producto } from "@/types/producto";
import { formatearMoneda } from "@/utils/formato";
import { StyleSheet, Text, View } from "react-native";

interface ProductoFacturaCardProps {
  producto: Producto;
  cantidad: number;
  onMas: () => void;
  onMenos: () => void;
}

export function ProductoFacturaCard({
  producto,
  cantidad,
  onMas,
  onMenos,
}: ProductoFacturaCardProps) {
  const theme = useTheme();
  const seleccionado = cantidad > 0;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: seleccionado
            ? theme.backgroundSelected
            : theme.backgroundElement,
          borderColor: seleccionado ? theme.primary : theme.border,
        },
      ]}
    >
      <View style={styles.fila}>
        <Text
          style={[styles.descripcion, { color: theme.text }]}
          numberOfLines={1}
        >
          {producto.descripcion}
        </Text>
        <Text style={[styles.precio, { color: theme.text }]}>
          {formatearMoneda(producto.precio)}
        </Text>
      </View>

      <View style={[styles.fila, styles.filaAccion]}>
        <Text style={[styles.detalle, { color: theme.textSecondary }]}>
          {producto.codigo} · IVA {producto.iva}%
        </Text>

        {seleccionado ? (
          <SelectorCantidad
            cantidad={cantidad}
            onMas={onMas}
            onMenos={onMenos}
          />
        ) : (
          <Boton titulo="Agregar" variante="secundario" onPress={onMas} />
        )}
      </View>
    </View>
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
  filaAccion: { minHeight: 52 },
  descripcion: { flex: 1, fontSize: 17, fontWeight: "700" },
  precio: { marginLeft: Spacing.two, fontSize: 17, fontWeight: "700" },
  detalle: { fontSize: 14 },
});

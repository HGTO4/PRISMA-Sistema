import { Boton } from "@/components/boton";
import { MaxContentWidth, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { formatearMoneda } from "@/utils/formato";
import { StyleSheet, Text, View } from "react-native";

interface BarraFacturaProps {
  cantidadProductos: number;
  total: number;
  onContinuar: () => void;
}

export function BarraFactura({
  cantidadProductos,
  total,
  onContinuar,
}: BarraFacturaProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.barra,
        { backgroundColor: theme.backgroundElement, borderColor: theme.border },
      ]}
    >
      <View style={styles.contenido}>
        <View>
          <Text style={{ color: theme.textSecondary }}>
            {cantidadProductos}{" "}
            {cantidadProductos === 1 ? "producto" : "productos"}
          </Text>

          <Text style={[styles.total, { color: theme.text }]}>
            {formatearMoneda(total)}
          </Text>
        </View>
        <Boton titulo="Continuar" onPress={onContinuar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  barra: {
    borderTopWidth: 1,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  contenido: {
    width: "100%",
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.three,
  },
  total: { fontSize: 18, fontWeight: "700" },
});

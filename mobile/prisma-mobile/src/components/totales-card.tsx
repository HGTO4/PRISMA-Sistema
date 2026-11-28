import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { TotalesFactura } from "@/types/factura";
import { formatearMoneda } from "@/utils/formato";
import { StyleSheet, Text, View } from "react-native";

interface FilaTotalProps {
  etiqueta: string;
  valor: number;
  destacada?: boolean;
}

function FilaTotal({ etiqueta, valor, destacada }: FilaTotalProps) {
  const theme = useTheme();
  const color = destacada ? theme.text : theme.textSecondary;

  return (
    <View style={styles.fila}>
      <Text
        style={[destacada ? styles.textoDestacado : styles.texto, { color }]}
      >
        {etiqueta}
      </Text>
      <Text
        style={[destacada ? styles.textoDestacado : styles.texto, { color }]}
      >
        {formatearMoneda(valor)}
      </Text>
    </View>
  );
}

interface TotalesCardProps {
  totales: TotalesFactura;
}

export function TotalesCard({ totales }: TotalesCardProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.backgroundElement, borderColor: theme.border },
      ]}
    >
      <FilaTotal etiqueta="Subtotal" valor={totales.subtotal} />
      <FilaTotal etiqueta="IVA" valor={totales.totalIVA} />
      <FilaTotal etiqueta="Total" valor={totales.total} destacada />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Spacing.three,
    borderWidth: 1,
    padding: Spacing.three,
    gap: Spacing.one,
    marginBottom: Spacing.three,
  },
  fila: { flexDirection: "row", justifyContent: "space-between" },
  texto: { fontSize: 15 },
  textoDestacado: { fontSize: 18, fontWeight: "700" },
});

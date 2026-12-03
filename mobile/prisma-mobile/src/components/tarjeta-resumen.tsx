import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Pressable, StyleSheet, Text } from "react-native";

interface TarjetaResumenProps {
  etiqueta: string;
  valor: string;
  acento: string;
  onPress?: () => void;
}

export function TarjetaResumen({
  etiqueta,
  valor,
  acento,
  onPress,
}: TarjetaResumenProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={onPress === undefined}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.backgroundElement,
          borderColor: theme.border,
          borderLeftColor: acento,
        },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.etiqueta, { color: theme.textSecondary }]}>
        {etiqueta}
      </Text>
      <Text style={[styles.valor, { color: theme.text }]}>{valor}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    flexBasis: 150,
    borderWidth: 1,
    borderLeftWidth: 4,
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  pressed: { opacity: 0.7 },
  etiqueta: { fontSize: 13, fontWeight: "600", textTransform: "uppercase" },
  valor: { fontSize: 28, fontWeight: "700" },
});

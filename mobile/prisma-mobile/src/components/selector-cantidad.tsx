import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface SelectorCantidadProps {
  cantidad: number;
  onMas: () => void;
  onMenos: () => void;
}

interface BotonCantidadProps {
  texto: string;
  onPress: () => void;
}

function BotonCantidad({ texto, onPress }: BotonCantidadProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.boton,
        { borderColor: theme.border, backgroundColor: theme.backgroundElement },
      ]}
    >
      <Text style={[styles.textoBoton, { color: theme.text }]}>{texto}</Text>
    </Pressable>
  );
}

export function SelectorCantidad({
  cantidad,
  onMas,
  onMenos,
}: SelectorCantidadProps) {
  const theme = useTheme();

  return (
    <View style={styles.contenedor}>
      <BotonCantidad texto="−" onPress={onMenos} />
      <Text style={[styles.numero, { color: theme.text }]}>{cantidad}</Text>
      <BotonCantidad texto="+" onPress={onMas} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.three,
  },
  numero: {
    fontSize: 16,
    fontWeight: "600",
    minWidth: 24,
    textAlign: "center",
  },
  boton: {
    width: 36,
    height: 36,
    borderWidth: 1,
    borderRadius: Spacing.two,
    alignItems: "center",
    justifyContent: "center",
  },
  textoBoton: { fontSize: 20, fontWeight: "600" },
});

import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { Opcion } from "@/types/comun";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface SelectorOpcionesProps<T extends string> {
  opciones: readonly Opcion<T>[];
  seleccionada: T;
  onElegir: (opcion: T) => void;
}

export function SelectorOpciones<T extends string>({
  opciones,
  seleccionada,
  onElegir,
}: SelectorOpcionesProps<T>) {
  const theme = useTheme();

  return (
    <View style={styles.contenedor}>
      {opciones.map((opcion) => {
        const activa = opcion.valor === seleccionada;

        return (
          <Pressable
            key={opcion.valor}
            onPress={() => onElegir(opcion.valor)}
            style={[
              styles.opcion,
              {
                backgroundColor: activa
                  ? theme.backgroundSelected
                  : theme.backgroundElement,
                borderColor: activa ? theme.primary : theme.border,
              },
            ]}
          >
            <Text
              style={{
                color: activa ? theme.primary : theme.text,
                fontWeight: "600",
              }}
            >
              {opcion.etiqueta}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.two,
    marginBottom: Spacing.three,
  },
  opcion: {
    borderWidth: 1,
    borderRadius: Spacing.two,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
});

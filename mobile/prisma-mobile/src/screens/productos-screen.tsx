import { Boton } from "@/components/boton";
import { CampoBusqueda } from "@/components/campo-busqueda";
import { EstadoDeCarga } from "@/components/estado-de-carga";
import { Pantalla } from "@/components/pantalla";
import { ProductoCard } from "@/components/producto-card";
import { SelectorOpciones } from "@/components/selector-opciones";
import { FILTROS_ESTADO } from "@/constants/filtros";
import { Spacing } from "@/constants/theme";
import { useProductos } from "@/hooks/use-productos";
import { useTheme } from "@/hooks/use-theme";
import type { EstadoFiltro } from "@/types/comun";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export function ProductosScreen() {
  const theme = useTheme();
  const [buscar, setBuscar] = useState("");
  const [estado, setEstado] = useState<EstadoFiltro>("activos");
  const { data, isPending, error, refetch } = useProductos(estado, buscar);

  return (
    <Pantalla titulo="Productos" subtitulo="Tu catálogo">
      <View style={styles.acciones}>
        <Boton
          titulo="+ Nuevo producto"
          onPress={() => router.push("/productos/nuevo")}
        />
      </View>

      <SelectorOpciones
        opciones={FILTROS_ESTADO}
        seleccionada={estado}
        onElegir={setEstado}
      />

      <CampoBusqueda
        placeholder="Buscar por código o descripción"
        valor={buscar}
        onChangeText={setBuscar}
      />

      <EstadoDeCarga
        cargando={isPending}
        error={error}
        onReintentar={() => refetch()}
      />

      {data && data.length === 0 ? (
        <Text style={[styles.vacio, { color: theme.textSecondary }]}>
          No hay productos para mostrar.
        </Text>
      ) : null}

      {data?.map((producto) => (
        <ProductoCard
          key={producto.id}
          producto={producto}
          onPress={() =>
            router.push({
              pathname: "/productos/[id]",
              params: { id: producto.id },
            })
          }
        />
      ))}
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  acciones: {
    alignItems: "flex-end",
    marginBottom: Spacing.three,
  },
  vacio: {
    textAlign: "center",
    marginTop: Spacing.four,
  },
});

import { Boton } from "@/components/boton";
import { CampoBusqueda } from "@/components/campo-busqueda";
import { ClienteCard } from "@/components/cliente-card";
import { EstadoDeCarga } from "@/components/estado-de-carga";
import { Pantalla } from "@/components/pantalla";
import { SelectorOpciones } from "@/components/selector-opciones";
import { FILTROS_ESTADO } from "@/constants/filtros";
import { Spacing } from "@/constants/theme";
import { useClientes } from "@/hooks/use-clientes";
import { useTheme } from "@/hooks/use-theme";
import type { EstadoFiltro } from "@/types/comun";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export function ClientesScreen() {
  const theme = useTheme();
  const [buscar, setBuscar] = useState("");
  const [estado, setEstado] = useState<EstadoFiltro>("activos");
  const { data, isPending, error, refetch } = useClientes(estado, buscar);

  return (
    <Pantalla titulo="Clientes" subtitulo="Gestioná tus clientes">
      <View style={styles.acciones}>
        <Boton
          titulo="+ Nuevo cliente"
          onPress={() => router.push("/clientes/nuevo")}
        />
      </View>

      <SelectorOpciones
        opciones={FILTROS_ESTADO}
        seleccionada={estado}
        onElegir={setEstado}
      />

      <CampoBusqueda
        placeholder="Buscar por nombre, CUIT, DNI o email"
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
          No hay clientes para mostrar.
        </Text>
      ) : null}

      {data?.map((cliente) => (
        <ClienteCard
          key={cliente.id}
          cliente={cliente}
          onPress={() =>
            router.push({
              pathname: "/clientes/[id]",
              params: { id: cliente.id },
            })
          }
        />
      ))}
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  vacio: { textAlign: "center", marginTop: Spacing.four },
  acciones: {
    alignItems: "flex-end",
    marginBottom: Spacing.three,
  },
});

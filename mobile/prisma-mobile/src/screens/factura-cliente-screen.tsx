import { CampoBusqueda } from "@/components/campo-busqueda";
import { ClienteCard } from "@/components/cliente-card";
import { EstadoDeCarga } from "@/components/estado-de-carga";
import { Pantalla } from "@/components/pantalla";
import { Spacing } from "@/constants/theme";
import { useClientes } from "@/hooks/use-clientes";
import { useTheme } from "@/hooks/use-theme";
import { useFacturaBorrador } from "@/store/factura-borrador-store";
import type { Cliente } from "@/types/cliente";
import { volverOIr } from "@/utils/navegacion";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text } from "react-native";

export function FacturaClienteScreen() {
  const theme = useTheme();
  const elegirCliente = useFacturaBorrador((estado) => estado.elegirCliente);
  const [buscar, setBuscar] = useState("");
  const { data, isPending, error, refetch } = useClientes("activos", buscar);
  const elegir = (cliente: Cliente) => {
    elegirCliente(cliente);
    router.push("/facturas/nueva/productos");
  };

  return (
    <Pantalla
      titulo="Nueva factura"
      subtitulo="Paso 1 de 3: elegí el cliente"
      onBack={() => volverOIr("/facturas")}
    >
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
          onPress={() => elegir(cliente)}
        />
      ))}
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  vacio: { textAlign: "center", marginTop: Spacing.four },
});

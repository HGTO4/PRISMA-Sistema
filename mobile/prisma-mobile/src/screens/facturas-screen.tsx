import { Boton } from "@/components/boton";
import { CampoBusqueda } from "@/components/campo-busqueda";
import { EstadoDeCarga } from "@/components/estado-de-carga";
import { FacturaCard } from "@/components/factura-card";
import { Pantalla } from "@/components/pantalla";
import { SelectorOpciones } from "@/components/selector-opciones";
import { FILTROS_FACTURA } from "@/constants/filtros";
import { Spacing } from "@/constants/theme";
import { useFacturas } from "@/hooks/use-facturas";
import { useTheme } from "@/hooks/use-theme";
import { useFacturaBorrador } from "@/store/factura-borrador-store";
import type { EstadoFactura } from "@/types/comun";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export function FacturasScreen() {
  const theme = useTheme();
  const limpiarBorrador = useFacturaBorrador((estado) => estado.limpiar);
  const [buscar, setBuscar] = useState("");
  const [estado, setEstado] = useState<EstadoFactura>("activas");
  const { data, isPending, error, refetch } = useFacturas(estado, buscar);
  const nuevaFactura = () => {
    limpiarBorrador();
    router.push("/facturas/nueva/cliente");
  };

  return (
    <Pantalla titulo="Facturas" subtitulo="Facturas emitidas">
      <View style={styles.acciones}>
        <Boton titulo="+ Nueva factura" onPress={nuevaFactura} />
      </View>

      <SelectorOpciones
        opciones={FILTROS_FACTURA}
        seleccionada={estado}
        onElegir={setEstado}
      />

      <CampoBusqueda
        placeholder="Buscar por número o cliente"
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
          No hay facturas para mostrar.
        </Text>
      ) : null}

      {data?.map((factura) => (
        <FacturaCard
          key={factura.id}
          factura={factura}
          onPress={() =>
            router.push({
              pathname: "/facturas/[id]",
              params: { id: factura.id },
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
  vacio: { textAlign: "center", marginTop: Spacing.four },
});

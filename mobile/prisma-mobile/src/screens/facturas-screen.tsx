import { Boton } from "@/components/boton";
import { CampoBusqueda } from "@/components/campo-busqueda";
import { EstadoDeCarga } from "@/components/estado-de-carga";
import { FacturaCard } from "@/components/factura-card";
import { Pantalla } from "@/components/pantalla";
import { SelectorOpciones } from "@/components/selector-opciones";
import { FILTROS_FACTURA } from "@/constants/filtros";
import { Spacing } from "@/constants/theme";
import { useFacturas } from "@/hooks/use-facturas";
import { useNuevaFactura } from "@/hooks/use-nueva-factura";
import { useTheme } from "@/hooks/use-theme";
import type { EstadoFactura } from "@/types/comun";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

function leerEstado(valor: string | undefined): EstadoFactura {
  return (
    FILTROS_FACTURA.find((filtro) => filtro.valor === valor)?.valor ?? "activas"
  );
}

export function FacturasScreen() {
  const theme = useTheme();
  const [buscar, setBuscar] = useState("");
  const { estado: estadoDeLaDireccion } = useLocalSearchParams<{
    estado?: string;
  }>();
  const estado = leerEstado(estadoDeLaDireccion);
  const { data, isPending, error, refetch } = useFacturas(estado, buscar);
  const nuevaFactura = useNuevaFactura();

  return (
    <Pantalla titulo="Facturas" subtitulo="Facturas emitidas">
      <View style={styles.acciones}>
        <Boton titulo="+ Nueva factura" onPress={nuevaFactura} />
      </View>

      <SelectorOpciones
        opciones={FILTROS_FACTURA}
        seleccionada={estado}
        onElegir={(nuevo) => router.setParams({ estado: nuevo })}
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

import { StyleSheet, Text, View } from "react-native";

import { Boton } from "@/components/boton";
import { EstadoDeCarga } from "@/components/estado-de-carga";
import { FacturaCard } from "@/components/factura-card";
import { Pantalla } from "@/components/pantalla";
import { TarjetaResumen } from "@/components/tarjeta-resumen";
import { AppColors, Spacing } from "@/constants/theme";
import { useDashboard } from "@/hooks/use-dashboard";
import { useNuevaFactura } from "@/hooks/use-nueva-factura";
import { useTheme } from "@/hooks/use-theme";
import { formatearMoneda } from "@/utils/formato";
import { router } from "expo-router";

export function InicioScreen() {
  const theme = useTheme();
  const { data, isPending, error, refetch } = useDashboard();
  const nuevaFactura = useNuevaFactura();

  return (
    <Pantalla
      titulo="Panel de control"
      subtitulo="Resumen general del sistema de facturación"
    >
      <View style={styles.acciones}>
        <Boton titulo="+ Nueva factura" onPress={nuevaFactura} />
      </View>

      <EstadoDeCarga
        cargando={isPending}
        error={error}
        onReintentar={() => refetch()}
      />

      {data ? (
        <>
          <View style={styles.grilla}>
            <TarjetaResumen
              etiqueta="Clientes activos"
              valor={String(data.clientesActivos)}
              acento={theme.primary}
              onPress={() => router.push("/clientes")}
            />

            <TarjetaResumen
              etiqueta="Productos activos"
              valor={String(data.productosActivos)}
              acento={theme.primary}
              onPress={() => router.push("/productos")}
            />

            <TarjetaResumen
              etiqueta="Facturas activas"
              valor={String(data.facturasActivas)}
              acento={theme.primary}
              onPress={() =>
                router.push({
                  pathname: "/facturas",
                  params: { estado: "activas" },
                })
              }
            />

            <TarjetaResumen
              etiqueta="Facturas anuladas"
              valor={String(data.facturasAnuladas)}
              acento={theme.danger}
              onPress={() =>
                router.push({
                  pathname: "/facturas",
                  params: { estado: "anuladas" },
                })
              }
            />
          </View>

          <View style={styles.total}>
            <TarjetaResumen
              etiqueta="Total facturado"
              valor={formatearMoneda(data.totalFacturado)}
              acento={AppColors.success}
            />
          </View>

          <Text style={[styles.seccion, { color: theme.text }]}>
            Últimas facturas
          </Text>

          {data.ultimasFacturas.length === 0 ? (
            <Text style={{ color: theme.textSecondary }}>
              Todavía no hay facturas emitidas.
            </Text>
          ) : (
            data.ultimasFacturas.map((factura) => (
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
            ))
          )}
        </>
      ) : null}
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  acciones: {
    alignItems: "flex-end",
    marginBottom: Spacing.three,
  },
  grilla: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.three,
  },
  total: {
    flexDirection: "row",
    marginTop: Spacing.three,
  },
  seccion: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: Spacing.four,
    marginBottom: Spacing.two,
  },
});

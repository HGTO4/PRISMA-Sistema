import { Boton } from "@/components/boton";
import { DatoFila } from "@/components/dato-fila";
import { DetalleFacturaFila } from "@/components/detalle-factura-fila";
import { EstadoDeCarga } from "@/components/estado-de-carga";
import { Pantalla } from "@/components/pantalla";
import { TotalesCard } from "@/components/totales-card";
import { Spacing } from "@/constants/theme";
import { useAnularFactura, useFactura } from "@/hooks/use-facturas";
import { useTheme } from "@/hooks/use-theme";
import { confirmar } from "@/utils/confirmar";
import { volverOIr } from "@/utils/navegacion";
import { StyleSheet, Text, View } from "react-native";

interface FacturaDetalleScreenProps {
  id: number;
}

export function FacturaDetalleScreen({ id }: FacturaDetalleScreenProps) {
  const theme = useTheme();
  const { data: factura, isPending, error, refetch } = useFactura(id);
  const anularFactura = useAnularFactura();
  const anular = () => {
    if (!factura) return;

    confirmar(
      "Anular factura",
      `¿Querés anular la factura N° ${factura.numero}? Esta acción no se puede deshacer.`,
      "Anular",
      () => anularFactura.mutate(id),
    );
  };
  const subtitulo = factura
    ? factura.activa
      ? "Factura activa"
      : "Factura anulada"
    : undefined;

  return (
    <Pantalla
      titulo={factura ? `Factura N° ${factura.numero}` : "Factura"}
      subtitulo={subtitulo}
      onBack={() => volverOIr("/facturas")}
    >
      <EstadoDeCarga
        cargando={isPending}
        error={error}
        onReintentar={() => refetch()}
      />

      {factura ? (
        <>
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.backgroundElement,
                borderColor: theme.border,
              },
            ]}
          >
            <DatoFila etiqueta="Cliente" valor={factura.clienteNombre} />
            <DatoFila
              etiqueta="Fecha de emisión"
              valor={new Date(factura.fechaEmision).toLocaleString("es-AR")}
            />
            <DatoFila etiqueta="Método de pago" valor={factura.metodoPago} />
            <DatoFila etiqueta="Nota" valor={factura.nota} />
          </View>

          <Text style={[styles.seccion, { color: theme.text }]}>Productos</Text>

          {factura.detalles.map((detalle) => (
            <DetalleFacturaFila key={detalle.id} detalle={detalle} />
          ))}

          <View style={styles.totales}>
            <TotalesCard totales={factura} />
          </View>

          {factura.activa ? (
            <Boton
              titulo="Anular factura"
              variante="peligro"
              deshabilitado={anularFactura.isPending}
              onPress={anular}
            />
          ) : null}

          {anularFactura.error ? (
            <Text style={[styles.error, { color: theme.danger }]}>
              {anularFactura.error.message}
            </Text>
          ) : null}
        </>
      ) : null}
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Spacing.three,
    borderWidth: 1,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  seccion: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: Spacing.four,
    marginBottom: Spacing.one,
  },
  totales: { marginTop: Spacing.three },
  error: { textAlign: "center", marginTop: Spacing.three },
});

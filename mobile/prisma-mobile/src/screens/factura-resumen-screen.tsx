import { Boton } from "@/components/boton";
import { CampoTexto } from "@/components/campo-texto";
import { DatoFila } from "@/components/dato-fila";
import { Pantalla } from "@/components/pantalla";
import { SelectorOpciones } from "@/components/selector-opciones";
import { TotalesCard } from "@/components/totales-card";
import { OPCIONES_PAGO } from "@/constants/metodos-pago";
import { Spacing } from "@/constants/theme";
import { useCrearFactura } from "@/hooks/use-facturas";
import { useTheme } from "@/hooks/use-theme";
import { useFacturaBorrador } from "@/store/factura-borrador-store";
import type { BorradorFactura } from "@/types/factura";
import {
  aFacturaCrear,
  calcularLinea,
  calcularTotales,
  validarBorrador,
} from "@/utils/factura-borrador";
import { formatearMoneda } from "@/utils/formato";
import { volverOIr } from "@/utils/navegacion";
import { Redirect, router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export function FacturaResumenScreen() {
  const theme = useTheme();
  const cliente = useFacturaBorrador((estado) => estado.cliente);
  const items = useFacturaBorrador((estado) => estado.items);
  const metodoPago = useFacturaBorrador((estado) => estado.metodoPago);
  const nota = useFacturaBorrador((estado) => estado.nota);
  const elegirMetodoPago = useFacturaBorrador(
    (estado) => estado.elegirMetodoPago,
  );
  const cambiarNota = useFacturaBorrador((estado) => estado.cambiarNota);
  const crearFactura = useCrearFactura();

  if (cliente === null) {
    return <Redirect href="/facturas/nueva/cliente" />;
  }

  const borrador: BorradorFactura = { cliente, items, metodoPago, nota };
  const problema = validarBorrador(borrador);

  const confirmar = () => {
    const datos = aFacturaCrear(borrador);

    if (datos === null) return;

    crearFactura.mutate(datos, {
      onSuccess: (creada) => {
        router.dismissAll();
        router.push({ pathname: "/facturas/[id]", params: { id: creada.id } });
      },
    });
  };

  return (
    <Pantalla
      titulo="Nueva factura"
      subtitulo="Paso 3 de 3: revisá y confirmá"
      onBack={() => volverOIr("/facturas/nueva/productos")}
    >
      <DatoFila etiqueta="Cliente" valor={cliente.nombre} />

      <Text style={[styles.seccion, { color: theme.text }]}>Productos</Text>

      {items.map((item) => (
        <View key={item.producto.id} style={styles.linea}>
          <Text
            style={[styles.lineaTexto, { color: theme.text }]}
            numberOfLines={1}
          >
            {item.cantidad} × {item.producto.descripcion}
          </Text>
          <Text style={{ color: theme.text }}>
            {formatearMoneda(calcularLinea(item).subtotal)}
          </Text>
        </View>
      ))}

      <Text style={[styles.seccion, { color: theme.text }]}>
        Método de pago *
      </Text>

      {metodoPago === "" ? (
        <Text style={[styles.requerido, { color: theme.danger }]}>
          Elegí cómo se paga la factura para poder confirmarla.
        </Text>
      ) : null}

      <SelectorOpciones
        opciones={OPCIONES_PAGO}
        seleccionada={metodoPago}
        onElegir={elegirMetodoPago}
      />

      <CampoTexto
        etiqueta="Nota (opcional)"
        valor={nota}
        onChangeText={cambiarNota}
        maxLength={500}
      />

      <Text style={[styles.seccion, { color: theme.text }]}>
        Totales estimados
      </Text>

      <TotalesCard totales={calcularTotales(items)} />

      <Text style={[styles.aclaracion, { color: theme.textSecondary }]}>
        Los importes finales los calcula el servidor al emitir la factura.
      </Text>

      {crearFactura.error ? (
        <Text style={[styles.error, { color: theme.danger }]}>
          {crearFactura.error.message}
        </Text>
      ) : null}

      <Boton
        titulo={crearFactura.isPending ? "Emitiendo..." : "Confirmar factura"}
        onPress={confirmar}
        deshabilitado={problema !== null || crearFactura.isPending}
      />
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  seccion: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: Spacing.three,
    marginBottom: Spacing.two,
  },
  linea: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: Spacing.one,
  },
  lineaTexto: { flex: 1, marginRight: Spacing.two },
  aclaracion: { textAlign: "center", marginBottom: Spacing.three },
  error: { textAlign: "center", marginBottom: Spacing.three },
  requerido: { marginBottom: Spacing.two },
});

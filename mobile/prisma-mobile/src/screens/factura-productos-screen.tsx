import { BarraFactura } from "@/components/barra-factura";
import { CampoBusqueda } from "@/components/campo-busqueda";
import { EstadoDeCarga } from "@/components/estado-de-carga";
import { Pantalla } from "@/components/pantalla";
import { ProductoFacturaCard } from "@/components/producto-factura-card";
import { Spacing } from "@/constants/theme";
import { useProductos } from "@/hooks/use-productos";
import { useTheme } from "@/hooks/use-theme";
import { useFacturaBorrador } from "@/store/factura-borrador-store";
import type { Producto } from "@/types/producto";
import { calcularTotales } from "@/utils/factura-borrador";
import { volverOIr } from "@/utils/navegacion";
import { Redirect, router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text } from "react-native";

export function FacturaProductosScreen() {
  const theme = useTheme();
  const cliente = useFacturaBorrador((estado) => estado.cliente);
  const items = useFacturaBorrador((estado) => estado.items);
  const agregarProducto = useFacturaBorrador(
    (estado) => estado.agregarProducto,
  );
  const cambiarCantidad = useFacturaBorrador(
    (estado) => estado.cambiarCantidad,
  );
  const quitarProducto = useFacturaBorrador((estado) => estado.quitarProducto);
  const [buscar, setBuscar] = useState("");
  const { data, isPending, error, refetch } = useProductos("activos", buscar);
  const cantidadDe = (productoId: number) =>
    items.find((item) => item.producto.id === productoId)?.cantidad ?? 0;
  const quitarUna = (producto: Producto) => {
    const cantidad = cantidadDe(producto.id);

    if (cantidad <= 1) {
      quitarProducto(producto.id);
    } else {
      cambiarCantidad(producto.id, cantidad - 1);
    }
  };
  const pie =
    items.length > 0 ? (
      <BarraFactura
        cantidadProductos={items.length}
        total={calcularTotales(items).total}
        onContinuar={() => router.push("/facturas/nueva/resumen")}
      />
    ) : undefined;

  if (cliente === null) {
    return <Redirect href="/facturas/nueva/cliente" />;
  }

  return (
    <Pantalla
      titulo="Nueva factura"
      subtitulo={`Paso 2 de 3 · ${cliente.nombre}`}
      onBack={() => volverOIr("/facturas/nueva/cliente")}
      pie={pie}
    >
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
        <Text style={[styles.ayuda, { color: theme.textSecondary }]}>
          No hay productos para mostrar.
        </Text>
      ) : null}

      {data?.map((producto) => (
        <ProductoFacturaCard
          key={producto.id}
          producto={producto}
          cantidad={cantidadDe(producto.id)}
          onMas={() => agregarProducto(producto)}
          onMenos={() => quitarUna(producto)}
        />
      ))}
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  ayuda: { textAlign: "center", marginVertical: Spacing.three },
});

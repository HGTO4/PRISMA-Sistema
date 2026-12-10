import type { Cliente } from "@/types/cliente";
import type { BorradorFactura } from "@/types/factura";
import type { Producto } from "@/types/producto";
import {
  aFacturaCrear,
  calcularLinea,
  calcularTotales,
  validarBorrador,
} from "@/utils/factura-borrador";

const crearProducto = (cambios: Partial<Producto> = {}): Producto => ({
  id: 1,
  codigo: "PRUEBA-1",
  descripcion: "Producto de prueba",
  precio: 1000,
  iva: 21,
  activo: true,
  fechaAlta: "2026-01-01T00:00:00",
  ...cambios,
});

const mouse = crearProducto({
  id: 2,
  descripcion: "Mouse inalámbrico",
  precio: 18500,
});
const cable = crearProducto({ id: 7, descripcion: "Cable HDMI", precio: 6500 });

const cliente: Cliente = {
  id: 5,
  nombre: "Ana Lucía Fernández",
  cuit: null,
  dni: "25987654",
  direccion: null,
  localidad: null,
  provincia: null,
  codigoPostal: null,
  telefono: null,
  email: null,
  fechaAlta: "2026-01-01T00:00:00",
  activo: true,
};

const crearBorrador = (
  cambios: Partial<BorradorFactura> = {},
): BorradorFactura => ({
  cliente: null,
  items: [],
  metodoPago: "",
  nota: "",
  ...cambios,
});

const borradorCompleto = crearBorrador({
  cliente,
  items: [
    { producto: mouse, cantidad: 2 },
    { producto: cable, cantidad: 1 },
  ],
  metodoPago: "Efectivo",
  nota: "Entrega el lunes",
});

describe("calcularLinea", () => {
  it("calcula subtotal e IVA de un item", () => {
    const resultado = calcularLinea({ producto: mouse, cantidad: 2 });

    expect(resultado.subtotal).toBe(37000);
    expect(resultado.importeIVA).toBe(7770);
  });

  it("devuelve IVA cero si el producto no lleva IVA", () => {
    const producto = crearProducto({ precio: 500, iva: 0 });
    const resultado = calcularLinea({ producto, cantidad: 2 });

    expect(resultado.subtotal).toBe(1000);
    expect(resultado.importeIVA).toBe(0);
  });

  it("redondea a 2 decimales los resultados con error de coma flotante", () => {
    const producto = crearProducto({ precio: 0.1 });
    const resultado = calcularLinea({ producto, cantidad: 3 });

    expect(resultado.subtotal).toBe(0.3);
    expect(resultado.importeIVA).toBe(0.06);
  });

  it("redondea hacia arriba el caso clásico de 1.005", () => {
    const producto = crearProducto({ precio: 1.005, iva: 0 });
    const resultado = calcularLinea({ producto, cantidad: 1 });

    expect(resultado.subtotal).toBe(1.01);
  });
});

describe("calcularTotales", () => {
  it("devuelve ceros si no hay items", () => {
    expect(calcularTotales([])).toEqual({ subtotal: 0, totalIVA: 0, total: 0 });
  });

  it("suma subtotal, IVA y total de varios items", () => {
    const items = [
      { producto: mouse, cantidad: 2 },
      { producto: cable, cantidad: 1 },
    ];

    expect(calcularTotales(items)).toEqual({
      subtotal: 43500,
      totalIVA: 9135,
      total: 52635,
    });
  });

  it("respeta un IVA distinto de 21%", () => {
    const items = [{ producto: crearProducto({ iva: 10.5 }), cantidad: 1 }];

    expect(calcularTotales(items)).toEqual({
      subtotal: 1000,
      totalIVA: 105,
      total: 1105,
    });
  });
});

describe("validarBorrador", () => {
  it("pide elegir un cliente cuando el borrador está vacío", () => {
    expect(validarBorrador(crearBorrador())).toBe("Elegí un cliente");
  });

  it("pide agregar un producto si hay cliente pero no hay items", () => {
    expect(validarBorrador(crearBorrador({ cliente }))).toBe(
      "Agregá al menos un producto",
    );
  });

  it("pide elegir un método de pago si hay cliente e ítems pero no método", () => {
    expect(
      validarBorrador(
        crearBorrador({ cliente, items: [{ producto: mouse, cantidad: 2 }] }),
      ),
    ).toBe("Elegí un método de pago");
  });

  it("devuelve null cuando el borrador está completo", () => {
    expect(validarBorrador(borradorCompleto)).toBeNull();
  });

  it("pide elegir un cliente aunque haya ítems y método de pago", () => {
    expect(
      validarBorrador(
        crearBorrador({
          items: [
            { producto: mouse, cantidad: 2 },
            { producto: cable, cantidad: 1 },
          ],
          metodoPago: "Efectivo",
        }),
      ),
    ).toBe("Elegí un cliente");
  });
});
describe("aFacturaCrear", () => {
  it("devuelve null si el borrador está incompleto", () => {
    expect(aFacturaCrear(crearBorrador())).toBeNull();
  });

  it("convierte un borrador completo en lo que espera la API", () => {
    expect(aFacturaCrear(borradorCompleto)).toEqual({
      clienteId: 5,
      items: [
        { productoId: 2, cantidad: 2 },
        { productoId: 7, cantidad: 1 },
      ],
      metodoPago: "Efectivo",
      nota: "Entrega el lunes",
    });
  });

  it("manda la nota como null si está vacía o tiene solo espacio", () => {
    const resultado = aFacturaCrear({ ...borradorCompleto, nota: "  " });
    const resultVacio = aFacturaCrear({ ...borradorCompleto, nota: "" });

    expect(resultado?.nota).toBeNull();
    expect(resultVacio?.nota).toBeNull();
  });

  it("recorta los espacios de la nota", () => {
    const resultado = aFacturaCrear({
      ...borradorCompleto,
      nota: "  Entrega el lunes  ",
    });

    expect(resultado?.nota).toBe("Entrega el lunes");
  });

  it("manda solo productoId y cantidad en cada ítem, nunca precios", () => {
    const resultado = aFacturaCrear(borradorCompleto);

    expect(resultado?.items[0]).toEqual({ productoId: 2, cantidad: 2 });
  });
});

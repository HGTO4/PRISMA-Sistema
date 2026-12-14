import type { Producto, ProductoForm } from "@/types/producto";
import {
  aFormularioProducto,
  aNumero,
  aProductoGuardar,
  formularioProductoVacio,
  validarFormularioProducto,
} from "@/utils/producto-formulario";

const formularioValido: ProductoForm = {
  codigo: "MOUSE-02",
  descripcion: "Mouse inalámbrico",
  precio: "18500",
  iva: "21",
};

const productoPrueba: Producto = {
  id: 1,
  codigo: "A-1",
  descripcion: "Mouse",
  precio: 1500.5,
  iva: 10.5,
  activo: true,
  fechaAlta: "2026-01-01T00:00:00",
};

describe("aNumero", () => {
  it("acepta la coma como separador decimal", () => {
    expect(aNumero("1500,50")).toBe(1500.5);
  });

  it("acepta el punto como separador decimal", () => {
    expect(aNumero("1500.50")).toBe(1500.5);
  });

  it("ignora los espacios alrededor", () => {
    expect(aNumero(" 25 ")).toBe(25);
  });

  it("devuelve NaN si no es un número", () => {
    expect(aNumero("abc")).toBeNaN();
  });

  it("devuelve NaN con separador de miles (limitación conocida)", () => {
    expect(aNumero("1.500,50")).toBeNaN();
  });
});

describe("validarFormularioProducto", () => {
  it("no devuelve errores con un formulario válido", () => {
    expect(validarFormularioProducto(formularioValido)).toEqual({});
  });

  it("marca los campos obligatorios vacíos, pero no el IVA", () => {
    const errores = validarFormularioProducto(formularioProductoVacio);

    expect(Object.keys(errores)).toEqual(["codigo", "descripcion", "precio"]);
  });

  it("rechaza un precio de 0", () => {
    const errores = validarFormularioProducto({
      ...formularioValido,
      precio: "0",
    });

    expect(Object.keys(errores)).toEqual(["precio"]);
  });

  it("acepta el precio mínimo de 0,01", () => {
    expect(
      validarFormularioProducto({ ...formularioValido, precio: "0,01" }),
    ).toEqual({});
  });

  it("rechaza un precio que no es un número", () => {
    const errores = validarFormularioProducto({
      ...formularioValido,
      precio: "abc",
    });

    expect(Object.keys(errores)).toEqual(["precio"]);
  });

  it("rechaza un IVA fuera del rango de 0 a 100", () => {
    const superaIVA = validarFormularioProducto({
      ...formularioValido,
      iva: "101",
    });
    const menorIVA = validarFormularioProducto({
      ...formularioValido,
      iva: "-1",
    });

    expect(Object.keys(superaIVA)).toEqual(["iva"]);
    expect(Object.keys(menorIVA)).toEqual(["iva"]);
  });

  it("acepta los bordes 0 y 100 de IVA", () => {
    expect(
      validarFormularioProducto({ ...formularioValido, iva: "100" }),
    ).toEqual({});
    expect(
      validarFormularioProducto({ ...formularioValido, iva: "0" }),
    ).toEqual({});
  });

  it("rechaza un código de solo espacios", () => {
    const errores = validarFormularioProducto({
      ...formularioValido,
      codigo: "   ",
    });

    expect(Object.keys(errores)).toEqual(["codigo"]);
  });
});

describe("aProductoGuardar", () => {
  it("limpia espacios y convierte precio e IVA a número", () => {
    expect(
      aProductoGuardar({
        codigo: " A-1 ",
        descripcion: " Mouse ",
        precio: "1500,50",
        iva: "10,5",
      }),
    ).toEqual({
      codigo: "A-1",
      descripcion: "Mouse",
      precio: 1500.5,
      iva: 10.5,
    });
  });
});

describe("aFormularioProducto", () => {
  it("convierte un producto en textos con coma decimal", () => {
    expect(aFormularioProducto(productoPrueba)).toEqual({
      codigo: "A-1",
      descripcion: "Mouse",
      precio: "1500,5",
      iva: "10,5",
    });
  });

  it("muestra un precio entero sin decimales", () => {
    const formulario = aFormularioProducto({
      ...productoPrueba,
      precio: 18500,
    });

    expect(formulario.precio).toBe("18500");
  });
});

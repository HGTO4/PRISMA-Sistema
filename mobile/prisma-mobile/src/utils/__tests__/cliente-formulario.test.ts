import type { Cliente, ClienteForm } from "@/types/cliente";
import {
  aClienteGuardar,
  aFormulario,
  formularioVacio,
  validarFormulario,
} from "@/utils/cliente-formulario";

const formularioValido: ClienteForm = { ...formularioVacio, nombre: "Ana" };

const clienteDePrueba: Cliente = {
  id: 5,
  nombre: "Ana",
  cuit: null,
  dni: "25987654",
  direccion: null,
  localidad: "Rosario",
  provincia: null,
  codigoPostal: null,
  telefono: null,
  email: null,
  fechaAlta: "2026-01-01T00:00:00",
  activo: true,
};

const clienteCompleto: Cliente = {
  id: 9,
  nombre: "Ana",
  cuit: "27-25987654-3",
  dni: "25987654",
  direccion: "Mitre 1122",
  localidad: "Rosario",
  provincia: "Santa Fe",
  codigoPostal: "2000",
  telefono: "341-555-1234",
  email: "ana@mail.com",
  fechaAlta: "2026-01-01T00:00:00",
  activo: true,
};

describe("validarFormulario", () => {
  it("no devuelve errores si solo está el nombre", () => {
    expect(validarFormulario(formularioValido)).toEqual({});
  });

  it("marca solo el nombre cuando el formulario está vacío", () => {
    const errores = validarFormulario(formularioVacio);

    expect(Object.keys(errores)).toEqual(["nombre"]);
  });

  it("rechaza un nombre de solo espacios", () => {
    const errores = validarFormulario({ ...formularioValido, nombre: "   " });

    expect(Object.keys(errores)).toEqual(["nombre"]);
  });

  it("rechaza un email sin formato válido", () => {
    const errores = validarFormulario({
      ...formularioValido,
      email: "ana.mail",
    });

    expect(Object.keys(errores)).toEqual(["email"]);
  });

  it("acepta un email válido", () => {
    expect(
      validarFormulario({
        ...formularioValido,
        email: "Ana@mail.com",
      }),
    ).toEqual({});
  });

  it("acepta un email válido con espacios alrededor", () => {
    expect(
      validarFormulario({ ...formularioValido, email: " Ana@mail.com " }),
    ).toEqual({});
  });

  it("acepta el email vacío, porque es opcional", () => {
    expect(validarFormulario({ ...formularioValido, email: "" })).toEqual({});
  });
});

describe("aClienteGuardar", () => {
  it("convierte los campos vacíos en null, nunca en texto vacío", () => {
    expect(aClienteGuardar(formularioValido)).toEqual({
      nombre: "Ana",
      cuit: null,
      dni: null,
      direccion: null,
      localidad: null,
      provincia: null,
      codigoPostal: null,
      telefono: null,
      email: null,
    });
  });

  it("recorta los espacios del nombre", () => {
    const datos = aClienteGuardar({ ...formularioVacio, nombre: "  Ana   " });

    expect(datos.nombre).toBe("Ana");
  });

  it("convierte los campos de solo espacios en null", () => {
    const datos = aClienteGuardar({
      ...formularioValido,
      cuit: "   ",
      dni: "   ",
      direccion: "   ",
      localidad: "  ",
      provincia: "   ",
      codigoPostal: "   ",
      telefono: "   ",
      email: "   ",
    });

    expect(datos).toEqual({
      nombre: "Ana",
      cuit: null,
      dni: null,
      direccion: null,
      localidad: null,
      provincia: null,
      codigoPostal: null,
      telefono: null,
      email: null,
    });
  });

  it("recorta los espacios de un campo opcional con datos", () => {
    const datos = aClienteGuardar({
      ...formularioValido,
      email: "   Ana@mail.com   ",
    });

    expect(datos.email).toBe("Ana@mail.com");
  });

  it("conserva los datos cargados", () => {
    const datos = aClienteGuardar({
      nombre: "Ana",
      cuit: "27-25987654-3",
      dni: "25987654",
      direccion: "Mitre 1122",
      localidad: "Rosario",
      provincia: "Santa Fe",
      codigoPostal: "2000",
      telefono: "341-555-1234",
      email: "ana@mail.com",
    });

    expect(datos).toEqual({
      nombre: "Ana",
      cuit: "27-25987654-3",
      dni: "25987654",
      direccion: "Mitre 1122",
      localidad: "Rosario",
      provincia: "Santa Fe",
      codigoPostal: "2000",
      telefono: "341-555-1234",
      email: "ana@mail.com",
    });
  });
});

describe("aFormulario", () => {
  it("convierte los campos null en texto vacío", () => {
    expect(aFormulario(clienteDePrueba)).toEqual({
      nombre: "Ana",
      cuit: "",
      dni: "25987654",
      direccion: "",
      localidad: "Rosario",
      provincia: "",
      codigoPostal: "",
      telefono: "",
      email: "",
    });
  });

  it("conserva los datos que sí existen", () => {
    expect(aFormulario(clienteCompleto)).toEqual({
      nombre: "Ana",
      cuit: "27-25987654-3",
      dni: "25987654",
      direccion: "Mitre 1122",
      localidad: "Rosario",
      provincia: "Santa Fe",
      codigoPostal: "2000",
      telefono: "341-555-1234",
      email: "ana@mail.com",
    });
  });

  it("ida y vuelta: formulario y de nuevo a datos conserva el cliente", () => {
    const datos = aClienteGuardar(aFormulario(clienteDePrueba));

    expect(datos).toEqual({
      nombre: "Ana",
      cuit: null,
      dni: "25987654",
      direccion: null,
      localidad: "Rosario",
      provincia: null,
      codigoPostal: null,
      telefono: null,
      email: null,
    });
  });

  it("trata un campo undefined igual que null (la API podría omitirlo)", () => {
    const sinCuit = {
      ...clienteDePrueba,
      cuit: undefined,
    } as unknown as Cliente;

    expect(aFormulario(sinCuit).cuit).toBe("");
  });
});

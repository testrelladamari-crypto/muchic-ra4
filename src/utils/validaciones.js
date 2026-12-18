// Las reglas viven en lib/validaciones.js; aquí se arman los esquemas de cada formulario.
import { Validaciones as V } from '../lib/index.js';

export const MEDIOS_PAGO = [
  { valor: 'tarjeta', texto: 'Tarjeta de débito/crédito' },
  { valor: 'yape', texto: 'Yape' },
  { valor: 'plin', texto: 'Plin' },
  { valor: 'transferencia', texto: 'Transferencia bancaria' }
];

export const DISTRITOS = [
  'Pimentel', 'Chiclayo', 'José Leonardo Ortiz', 'La Victoria', 'Lambayeque', 'Monsefú', 'Santa Rosa'
].map((d) => ({ valor: d, texto: d }));

/** Devuelve { campo: mensaje } solo con los errores. Los campos de pago dependen de valores.pago. */
export function validarCheckout(v) {
  const errores = {
    nombre: V.nombreCompleto(v.nombre),
    dni: V.dni(v.dni),
    telefono: V.telefono(v.telefono),
    correo: V.correo(v.correo),
    direccion: V.direccion(v.direccion),
    distrito: V.seleccion(v.distrito, 'Selecciona tu distrito.'),
    pago: V.seleccion(v.pago, 'Selecciona un medio de pago.'),
    terminos: V.aceptado(v.terminos, 'Debes aceptar el tratamiento de tus datos.')
  };

  if (v.pago === 'tarjeta') {
    errores.titular = V.nombreCompleto(v.titular);
    errores.numeroTarjeta = V.tarjeta(v.numeroTarjeta);
    errores.vencimiento = V.vencimiento(v.vencimiento);
    errores.cvv = V.cvv(v.cvv);
  } else if (v.pago === 'yape' || v.pago === 'plin') {
    errores.codigoPago = V.codigoPago(v.codigoPago);
  } else if (v.pago === 'transferencia') {
    errores.operacion = V.operacion(v.operacion);
  }

  return Object.fromEntries(Object.entries(errores).filter(([, mensaje]) => mensaje));
}

/** Inicio de sesión. */
export function validarLogin(v) {
  return limpiar({ correo: V.correo(v.correo), clave: V.requerido(v.clave, 'La contraseña') });
}

/** Creación de cuenta. */
export function validarRegistro(v) {
  return limpiar({
    nombre: V.nombreCompleto(v.nombre),
    telefono: V.telefono(v.telefono),
    correo: V.correo(v.correo),
    clave: V.clave(v.clave),
    confirmar: V.confirmacion(v.confirmar, v.clave),
    terminos: V.aceptado(v.terminos, 'Debes aceptar el tratamiento de tus datos.')
  });
}

/** Consulta / cotización. El RUC solo se exige a empresas. */
export function validarContacto(v) {
  return limpiar({
    nombre: V.nombreCompleto(v.nombre),
    telefono: V.telefono(v.telefono),
    correo: V.correo(v.correo),
    tipo: V.seleccion(v.tipo, 'Selecciona el tipo de cliente.'),
    ruc: v.tipo === 'empresa' ? V.ruc(v.ruc) : '',
    mensaje: V.textoMinimo(v.mensaje, 10, 300),
    terminos: V.aceptado(v.terminos, 'Debes aceptar el tratamiento de tus datos.')
  });
}

function limpiar(errores) {
  return Object.fromEntries(Object.entries(errores).filter(([, m]) => m));
}

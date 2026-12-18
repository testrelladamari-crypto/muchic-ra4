/* =========================================================
   validaciones.js
   Reglas de validación reutilizables (sin dependencias).
   Cada función recibe el valor y devuelve:
     - ''  (cadena vacía) si el dato es válido
     - un mensaje de error si es inválido
   ========================================================= */
window.Validaciones = (() => {

  const REGEX = {
    nombre: /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ'.\s-]+$/,
    dni: /^\d{8}$/,
    ruc: /^(10|15|17|20)\d{9}$/,
    telefono: /^9\d{8}$/,
    correo: /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/
  };

  const vacio = (v) => String(v ?? '').trim() === '';

  /* ---------- Reglas simples ---------- */
  function requerido(valor, etiqueta = 'Este campo') {
    return vacio(valor) ? `${etiqueta} es obligatorio.` : '';
  }

  function nombreCompleto(valor) {
    const v = String(valor).trim();
    if (vacio(v)) return 'Ingresa tus nombres y apellidos.';
    if (!REGEX.nombre.test(v)) return 'Usa solo letras y espacios (sin números ni símbolos).';
    if (v.split(/\s+/).length < 2) return 'Escribe al menos un nombre y un apellido.';
    if (v.length < 5 || v.length > 60) return 'Debe tener entre 5 y 60 caracteres.';
    return '';
  }

  function dni(valor) {
    const v = String(valor).trim();
    if (vacio(v)) return 'Ingresa tu DNI.';
    if (!REGEX.dni.test(v)) return 'El DNI debe tener exactamente 8 dígitos numéricos.';
    return '';
  }

  /* El RUC peruano tiene 11 dígitos y un dígito verificador (módulo 11). */
  function ruc(valor) {
    const v = String(valor).trim();
    if (vacio(v)) return 'Ingresa el RUC de la empresa.';
    if (!REGEX.ruc.test(v)) return 'El RUC debe tener 11 dígitos y empezar con 10, 15, 17 o 20.';
    const pesos = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
    const suma = pesos.reduce((acc, p, i) => acc + p * Number(v[i]), 0);
    let digito = 11 - (suma % 11);
    if (digito === 10) digito = 0;
    if (digito === 11) digito = 1;
    return digito === Number(v[10]) ? '' : 'El RUC ingresado no es válido (dígito verificador incorrecto).';
  }

  function telefono(valor) {
    const v = String(valor).replace(/\s+/g, '');
    if (vacio(v)) return 'Ingresa tu número de celular.';
    if (!REGEX.telefono.test(v)) return 'El celular debe tener 9 dígitos y empezar con 9.';
    return '';
  }

  function correo(valor) {
    const v = String(valor).trim();
    if (vacio(v)) return 'Ingresa tu correo electrónico.';
    if (!REGEX.correo.test(v)) return 'Escribe un correo válido, por ejemplo: nombre@dominio.com.';
    return '';
  }

  function clave(valor) {
    const v = String(valor);
    if (vacio(v)) return 'Ingresa tu contraseña.';
    if (v.length < 8) return 'La contraseña debe tener al menos 8 caracteres.';
    if (!/[A-Za-z]/.test(v) || !/\d/.test(v)) return 'Debe combinar letras y números.';
    return '';
  }

  function seleccion(valor, mensaje = 'Selecciona una opción.') {
    return vacio(valor) ? mensaje : '';
  }

  function cantidad(valor, min = 1, max = 200) {
    if (vacio(valor)) return 'Indica la cantidad.';
    const n = Number(valor);
    if (!Number.isInteger(n)) return 'La cantidad debe ser un número entero.';
    if (n < min || n > max) return `La cantidad debe estar entre ${min} y ${max}.`;
    return '';
  }

  function longitudMaxima(valor, max = 200) {
    return String(valor).length > max ? `Máximo ${max} caracteres.` : '';
  }

  function aceptado(marcado, mensaje = 'Debes aceptar para continuar.') {
    return marcado ? '' : mensaje;
  }

  function confirmacion(valor, original) {
    if (String(valor) === '') return 'Repite la contraseña.';
    return valor === original ? '' : 'Las contraseñas no coinciden.';
  }

  function textoMinimo(valor, min = 10, max = 300, etiqueta = 'El mensaje') {
    const v = String(valor).trim();
    if (v === '') return `${etiqueta} es obligatorio.`;
    if (v.length < min) return `${etiqueta} debe tener al menos ${min} caracteres.`;
    if (v.length > max) return `Máximo ${max} caracteres.`;
    return '';
  }

  function direccion(valor) {
    const v = String(valor).trim();
    if (vacio(v)) return 'Ingresa la dirección de entrega.';
    if (v.length < 8) return 'Escribe una dirección más completa (mínimo 8 caracteres).';
    if (v.length > 100) return 'La dirección no puede superar los 100 caracteres.';
    return '';
  }

  /* ---------- Datos de pago (simulados) ---------- */

  // Algoritmo de Luhn: detecta números de tarjeta mal digitados
  function luhn(numero) {
    let suma = 0;
    let doble = false;
    for (let i = numero.length - 1; i >= 0; i--) {
      let d = Number(numero[i]);
      if (doble) { d *= 2; if (d > 9) d -= 9; }
      suma += d;
      doble = !doble;
    }
    return suma % 10 === 0;
  }

  function tarjeta(valor) {
    const v = String(valor).replace(/[\s-]/g, '');
    if (vacio(v)) return 'Ingresa el número de tu tarjeta.';
    if (!/^\d{16}$/.test(v)) return 'El número de tarjeta debe tener 16 dígitos.';
    if (!luhn(v)) return 'El número de tarjeta no es válido.';
    return '';
  }

  function vencimiento(valor, hoy = new Date()) {
    const v = String(valor).trim();
    if (vacio(v)) return 'Ingresa la fecha de vencimiento.';
    const m = /^(\d{2})\/(\d{2})$/.exec(v);
    if (!m) return 'Usa el formato MM/AA, por ejemplo 08/29.';
    const mes = Number(m[1]);
    const anio = 2000 + Number(m[2]);
    if (mes < 1 || mes > 12) return 'El mes debe estar entre 01 y 12.';
    const vencida = anio < hoy.getFullYear() || (anio === hoy.getFullYear() && mes < hoy.getMonth() + 1);
    return vencida ? 'La tarjeta está vencida.' : '';
  }

  function cvv(valor) {
    const v = String(valor).trim();
    if (vacio(v)) return 'Ingresa el código de seguridad (CVV).';
    return /^\d{3}$/.test(v) ? '' : 'El CVV debe tener 3 dígitos.';
  }

  function codigoPago(valor) {
    const v = String(valor).trim();
    if (vacio(v)) return 'Ingresa el código de aprobación.';
    return /^\d{6}$/.test(v) ? '' : 'El código de aprobación tiene 6 dígitos.';
  }

  function operacion(valor) {
    const v = String(valor).trim();
    if (vacio(v)) return 'Ingresa el número de operación.';
    return /^\d{6,12}$/.test(v) ? '' : 'El número de operación debe tener entre 6 y 12 dígitos.';
  }

  return {
    requerido, nombreCompleto, dni, ruc, telefono, correo, clave, seleccion, cantidad, longitudMaxima, aceptado,
    confirmacion, textoMinimo, direccion, tarjeta, vencimiento, cvv, codigoPago, operacion
  };
})();

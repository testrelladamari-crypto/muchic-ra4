import { useEffect, useMemo, useRef, useState } from 'react';
import useFormulario from '../hooks/useFormulario.js';
import { DISTRITOS, MEDIOS_PAGO, validarCheckout } from '../utils/validaciones.js';
import { API, Carrito } from '../services/api.js';
import { formatoSoles } from '../services/api.js';
import CampoTexto from './CampoTexto.jsx';
import CampoSelect from './CampoSelect.jsx';
import CampoCheckbox from './CampoCheckbox.jsx';
import CamposPago from './CamposPago.jsx';
import Boton from './Boton.jsx';
import Alerta from './Alerta.jsx';

const VACIOS = {
  nombre: '', dni: '', telefono: '', correo: '', direccion: '', distrito: '',
  pago: '', titular: '', numeroTarjeta: '', vencimiento: '', cvv: '', codigoPago: '', operacion: '',
  terminos: false
};

/** Formulario de entrega y pago. Al pagar con éxito llama a onPagado(pedido). */
export default function FormularioCheckout({ usuario, items, total, onPagado }) {
  // Los datos de la cuenta rellenan el formulario una sola vez
  const iniciales = useMemo(
    () => ({ ...VACIOS, nombre: usuario.nombre, telefono: usuario.telefono || '', correo: usuario.correo }),
    [usuario]
  );
  const { valores, errores, campo, validarTodo } = useFormulario(iniciales, validarCheckout, iniciales);

  const [estado, setEstado] = useState('inactivo');   // 'inactivo' | 'procesando' | 'error'
  const [mensaje, setMensaje] = useState('');
  const refFormulario = useRef(null);
  const procesando = estado === 'procesando';

  // El título de la pestaña indica cuántos datos faltan
  useEffect(() => {
    const pendientes = Object.keys(errores).length;
    document.title = pendientes === 0 ? 'Muchic | Listo para pagar' : `Muchic | Checkout (${pendientes} por completar)`;
  }, [errores]);

  async function manejarEnvio(e) {
    e.preventDefault();
    setEstado('inactivo');

    const primerError = validarTodo();
    if (primerError) {
      setEstado('error');
      setMensaje('Revisa el formulario: hay campos con errores.');
      refFormulario.current.elements[primerError]?.focus();
      return;
    }

    try {
      setEstado('procesando');
      const pago = await API.procesarPago({ medio: valores.pago, monto: total, numeroTarjeta: valores.numeroTarjeta });
      const pedido = await API.crearPedido({
        items: items.map(({ id, nombre, cantidad, precioUnit, subtotal }) => ({ id, nombre, cantidad, precioUnit, subtotal })),
        total,
        entrega: {
          nombre: valores.nombre.trim(), dni: valores.dni, telefono: valores.telefono,
          correo: valores.correo.trim(), direccion: valores.direccion.trim(), distrito: valores.distrito
        },
        // Nunca se guarda la tarjeta completa: solo medio, referencia y últimos 4 dígitos
        pago: { medio: valores.pago, referencia: pago.referencia, ultimos4: pago.ultimos4 }
      });
      Carrito.vaciar();
      onPagado(pedido);
    } catch (err) {
      setEstado('error');
      setMensaje(err.message || 'No pudimos procesar el pago. Inténtalo nuevamente.');
    }
  }

  return (
    <form ref={refFormulario} onSubmit={manejarEnvio} noValidate className="checkout">
      <h2>Entrega y pago</h2>
      <p className="ayuda ayuda--intro">
        Los campos marcados con <span aria-hidden="true">*</span><span className="sr-only">asterisco</span> son obligatorios.
      </p>

      <fieldset disabled={procesando}>
        <legend>Datos de entrega</legend>
        <div className="form-grid">
          <CampoTexto id="nombre" label="Nombres y apellidos" autoComplete="name" {...campo('nombre')} />
          <CampoTexto id="dni" label="DNI" inputMode="numeric" maxLength={8} ayuda="8 dígitos numéricos." {...campo('dni')} />
          <CampoTexto id="telefono" label="Celular" tipo="tel" inputMode="numeric" maxLength={9} ayuda="Te llamaremos a este número para coordinar la entrega." {...campo('telefono')} />
          <CampoTexto id="correo" label="Correo electrónico" tipo="email" autoComplete="email" {...campo('correo')} />
          <CampoTexto id="direccion" label="Dirección de entrega" autoComplete="street-address" placeholder="Calle, número, referencia" {...campo('direccion')} />
          <CampoSelect id="distrito" label="Distrito" opciones={DISTRITOS} {...campo('distrito')} />
        </div>
      </fieldset>

      <fieldset disabled={procesando}>
        <legend>Medio de pago</legend>
        <CampoSelect id="pago" label="¿Cómo deseas pagar?" opciones={MEDIOS_PAGO} {...campo('pago')} />
        <CamposPago medio={valores.pago} campo={campo} total={total} />
      </fieldset>

      <CampoCheckbox id="terminos" {...campo('terminos')}>
        Acepto el tratamiento de mis datos personales para procesar mi pedido. <span className="req" aria-hidden="true">*</span>
      </CampoCheckbox>

      <div className="acciones">
        <Boton tipo="submit" disabled={procesando}>
          {procesando ? 'Procesando pago…' : `Pagar ${formatoSoles(total)}`}
        </Boton>
      </div>

      {estado === 'error' && <Alerta tipo="error" onCerrar={() => setEstado('inactivo')}>{mensaje}</Alerta>}
    </form>
  );
}

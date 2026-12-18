import { useRef, useState } from 'react';
import { API } from '../services/api.js';
import useFormulario from '../hooks/useFormulario.js';
import useTitulo from '../hooks/useTitulo.js';
import { validarContacto } from '../utils/validaciones.js';
import CampoTexto from '../components/CampoTexto.jsx';
import CampoSelect from '../components/CampoSelect.jsx';
import CampoAreaTexto from '../components/CampoAreaTexto.jsx';
import CampoCheckbox from '../components/CampoCheckbox.jsx';
import Boton from '../components/Boton.jsx';
import Alerta from '../components/Alerta.jsx';

const VACIO = { nombre: '', telefono: '', correo: '', tipo: '', ruc: '', mensaje: '', terminos: false };
const TIPOS = [{ valor: 'hogar', texto: 'Hogar' }, { valor: 'empresa', texto: 'Empresa' }];

export default function Contacto() {
  useTitulo('Contacto y consultas');
  const form = useFormulario(VACIO, validarContacto);
  const ref = useRef(null);
  const [estado, setEstado] = useState({ tipo: '', texto: '' });
  const [enviando, setEnviando] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    setEstado({ tipo: '', texto: '' });
    const primero = form.validarTodo();
    if (primero) {
      setEstado({ tipo: 'error', texto: 'Revisa el formulario: hay campos con errores.' });
      ref.current.elements[primero]?.focus();
      return;
    }
    const v = form.valores;
    setEnviando(true);
    try {
      await API.enviarConsulta({
        nombre: v.nombre.trim(), correo: v.correo.trim(), telefono: v.telefono, tipo: v.tipo,
        ruc: v.tipo === 'empresa' ? v.ruc : null, mensaje: v.mensaje.trim()
      });
      setEstado({ tipo: 'exito', texto: `¡Gracias, ${v.nombre.trim().split(' ')[0]}! Recibimos tu consulta y te responderemos a ${v.correo.trim()}.` });
      form.reiniciar();
    } catch (err) {
      setEstado({ tipo: 'error', texto: err.message || 'No pudimos enviar tu consulta. Inténtalo nuevamente.' });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="formulario formulario--alt">
      <div className="contenedor">
        <h1>Contacto y consultas</h1>
        <p className="ayuda ayuda--intro">¿Dudas o cotización para tu empresa o colegio? Escríbenos. Los campos marcados con <span aria-hidden="true">*</span><span className="sr-only">asterisco</span> son obligatorios.</p>
        <form ref={ref} onSubmit={enviar} noValidate aria-label="Formulario de contacto">
          <div className="form-grid">
            <CampoTexto id="c-nombre" label="Nombres y apellidos" autoComplete="name" placeholder="Ej. Ana Soto Rojas" {...form.campo('nombre')} />
            <CampoTexto id="c-telefono" label="Celular" tipo="tel" inputMode="numeric" maxLength={9} autoComplete="tel-national" placeholder="9XXXXXXXX" ayuda="9 dígitos, empieza con 9." {...form.campo('telefono')} />
            <CampoTexto id="c-correo" label="Correo electrónico" tipo="email" autoComplete="email" placeholder="nombre@dominio.com" {...form.campo('correo')} />
            <CampoSelect id="c-tipo" label="Tipo de cliente" opciones={TIPOS} {...form.campo('tipo')} />
            {form.valores.tipo === 'empresa' && (
              <CampoTexto id="c-ruc" label="RUC de la empresa" inputMode="numeric" maxLength={11} autoComplete="off" placeholder="11 dígitos" {...form.campo('ruc')} />
            )}
          </div>
          <CampoAreaTexto id="c-mensaje" label="Mensaje" max={300} placeholder="Cuéntanos en qué podemos ayudarte (mínimo 10 caracteres)…" {...form.campo('mensaje')} />
          <CampoCheckbox id="c-terminos" {...form.campo('terminos')}>
            Acepto el tratamiento de mis datos personales para atender mi consulta. <span className="req" aria-hidden="true">*</span>
          </CampoCheckbox>
          <Boton tipo="submit" disabled={enviando}>{enviando ? 'Procesando…' : 'Enviar consulta'}</Boton>
          {estado.texto && <Alerta tipo={estado.tipo}>{estado.texto}</Alerta>}
        </form>
      </div>
    </section>
  );
}

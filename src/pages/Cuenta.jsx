import { useRef, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { API } from '../services/api.js';
import useSesion from '../context/SesionContext.jsx';
import useFormulario from '../hooks/useFormulario.js';
import useTitulo from '../hooks/useTitulo.js';
import { validarLogin, validarRegistro } from '../utils/validaciones.js';
import CampoTexto from '../components/CampoTexto.jsx';
import CampoClave from '../components/CampoClave.jsx';
import CampoCheckbox from '../components/CampoCheckbox.jsx';
import Boton from '../components/Boton.jsx';
import Alerta from '../components/Alerta.jsx';

/** Envoltorio común: valida, bloquea el botón mientras espera, enfoca el primer error y muestra el resultado. */
function useEnvio(form, ejecutar) {
  const ref = useRef(null);
  const [estado, setEstado] = useState({ tipo: '', texto: '' });
  const [enviando, setEnviando] = useState(false);

  async function manejar(e) {
    e.preventDefault();
    setEstado({ tipo: '', texto: '' });
    const primero = form.validarTodo();
    if (primero) {
      setEstado({ tipo: 'error', texto: 'Revisa el formulario: hay campos con errores.' });
      ref.current.elements[primero]?.focus();
      return;
    }
    setEnviando(true);
    try {
      const mensaje = await ejecutar(form.valores);
      if (mensaje) setEstado({ tipo: 'exito', texto: mensaje });
    } catch (err) {
      setEstado({ tipo: 'error', texto: err.message || 'Ocurrió un error. Inténtalo nuevamente.' });
    } finally {
      setEnviando(false);
    }
  }
  return { ref, estado, enviando, manejar };
}

function FormLogin({ alEntrar }) {
  const form = useFormulario({ correo: '', clave: '' }, validarLogin);
  const { ref, estado, enviando, manejar } = useEnvio(form, async (v) => { await API.iniciarSesion(v.correo, v.clave); alEntrar(); });
  return (
    <form ref={ref} onSubmit={manejar} noValidate aria-label="Iniciar sesión">
      <CampoTexto id="login-correo" label="Correo electrónico" tipo="email" autoComplete="email" placeholder="nombre@dominio.com" {...form.campo('correo')} />
      <CampoClave id="login-clave" label="Contraseña" autoComplete="current-password" ayuda="Mínimo 8 caracteres, con letras y números." {...form.campo('clave')} />
      <Boton tipo="submit" disabled={enviando}>{enviando ? 'Procesando…' : 'Ingresar'}</Boton>
      {estado.texto && <Alerta tipo={estado.tipo}>{estado.texto}</Alerta>}
    </form>
  );
}

function FormRegistro({ alEntrar }) {
  const vacio = { nombre: '', telefono: '', correo: '', clave: '', confirmar: '', terminos: false };
  const form = useFormulario(vacio, validarRegistro);
  const { ref, estado, enviando, manejar } = useEnvio(form, async (v) => {
    const r = await API.registrar(v);
    if (r.requiereConfirmacion) { form.reiniciar(); return 'Cuenta creada. Revisa tu correo para confirmarla antes de iniciar sesión.'; }
    alEntrar();
    return '';
  });
  return (
    <form ref={ref} onSubmit={manejar} noValidate aria-label="Crear cuenta">
      <div className="form-grid">
        <CampoTexto id="r-nombre" label="Nombres y apellidos" autoComplete="name" placeholder="Ej. Ana Soto Rojas" {...form.campo('nombre')} />
        <CampoTexto id="r-telefono" label="Celular" tipo="tel" inputMode="numeric" maxLength={9} autoComplete="tel-national" placeholder="9XXXXXXXX" ayuda="9 dígitos, empieza con 9." {...form.campo('telefono')} />
        <CampoTexto id="r-correo" label="Correo electrónico" tipo="email" autoComplete="email" placeholder="nombre@dominio.com" {...form.campo('correo')} />
        <CampoClave id="r-clave" label="Contraseña" autoComplete="new-password" ayuda="Mínimo 8 caracteres, con letras y números." {...form.campo('clave')} />
        <CampoClave id="r-confirmar" label="Repite la contraseña" autoComplete="new-password" {...form.campo('confirmar')} />
      </div>
      <CampoCheckbox id="r-terminos" {...form.campo('terminos')}>
        Acepto el tratamiento de mis datos personales para gestionar mi cuenta y mis pedidos. <span className="req" aria-hidden="true">*</span>
      </CampoCheckbox>
      <Boton tipo="submit" disabled={enviando}>{enviando ? 'Procesando…' : 'Crear cuenta'}</Boton>
      {estado.texto && <Alerta tipo={estado.tipo}>{estado.texto}</Alerta>}
    </form>
  );
}

const PESTANAS = [['login', 'Iniciar sesión'], ['registro', 'Crear cuenta']];

export default function Cuenta() {
  useTitulo('Mi cuenta');
  const { usuario } = useSesion();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [activa, setActiva] = useState('login');
  const refs = useRef({});
  const alEntrar = () => navigate(state?.volver || '/cuenta', { replace: true });

  function teclas(e, i) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const sig = (i + (e.key === 'ArrowRight' ? 1 : -1) + PESTANAS.length) % PESTANAS.length;
    setActiva(PESTANAS[sig][0]);
    refs.current[PESTANAS[sig][0]]?.focus();
  }

  if (usuario) {
    return (
      <section className="formulario">
        <div className="contenedor">
          <h1>Mi cuenta</h1>
          <div className="panel-sesion">
            <p>Sesión iniciada como <strong>{usuario.nombre}</strong> ({usuario.correo}).</p>
            <div className="acciones">
              <Link to="/carrito" className="btn">Ver mi carrito y mis pedidos</Link>
              <Boton variante="secundario" onClick={() => API.cerrarSesion()}>Cerrar sesión</Boton>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="formulario">
      <div className="contenedor">
        <h1>Mi cuenta</h1>
        <div className="pestanas" role="tablist" aria-label="Acceso a la cuenta">
          {PESTANAS.map(([id, texto], i) => (
            <button key={id} type="button" role="tab" id={`tab-${id}`} className="pestana" ref={(el) => { refs.current[id] = el; }}
                    aria-selected={activa === id} aria-controls={`panel-${id}`} tabIndex={activa === id ? 0 : -1}
                    onClick={() => setActiva(id)} onKeyDown={(e) => teclas(e, i)}>{texto}</button>
          ))}
        </div>
        <div role="tabpanel" id={`panel-${activa}`} aria-labelledby={`tab-${activa}`}>
          {activa === 'login' ? <FormLogin alEntrar={alEntrar} /> : <FormRegistro alEntrar={alEntrar} />}
        </div>
      </div>
    </section>
  );
}

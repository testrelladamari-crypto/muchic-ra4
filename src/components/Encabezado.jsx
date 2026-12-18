import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { API } from '../services/api.js';

const ENLACES = [
  ['/', 'Inicio'], ['/productos', 'Productos'], ['/empresas', 'Para empresas'],
  ['/educacion', 'Educación (ODS 4)'], ['/nosotros', 'Nosotros'], ['/contacto', 'Contacto']
];

/** Encabezado global: navegación con NavLink (aria-current automático), sesión y contador del carrito. */
export default function Encabezado({ usuario, cantidad }) {
  const [abierto, setAbierto] = useState(false);
  const primerNombre = usuario ? usuario.nombre.split(' ')[0] : '';

  return (
    <header className="header">
      <div className="header__top contenedor">
        <Link to="/" className="logo"><img src="/img/logo.svg" alt="Muchic Soto S.A.C. – ir al inicio" width="140" height="40" /></Link>
        {usuario ? (
          <>
            <Link to="/cuenta" className="header__cuenta"><span aria-hidden="true">&#128100; </span>Hola, {primerNombre}</Link>
            <button type="button" className="header__salir" onClick={() => API.cerrarSesion()}>Salir</button>
          </>
        ) : (
          <Link to="/cuenta" className="header__cuenta"><span aria-hidden="true">&#128100; </span>Iniciar sesión</Link>
        )}
        <Link to="/carrito" className="carrito" aria-label={`Carrito de compras, ${cantidad} ${cantidad === 1 ? 'producto' : 'productos'}`}>
          <span aria-hidden="true">&#128722;</span><span className="carrito__n" aria-hidden="true">{cantidad}</span>
        </Link>
        <button type="button" className="menu-btn" aria-expanded={abierto} aria-controls="menu"
                aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setAbierto((a) => !a)}>
          <span aria-hidden="true">&#9776;</span>
        </button>
      </div>
      <nav className={`nav${abierto ? ' abierto' : ''}`} id="menu" aria-label="Navegación principal">
        <ul className="contenedor">
          {ENLACES.map(([ruta, texto]) => (
            <li key={ruta}><NavLink to={ruta} end={ruta === '/'} onClick={() => setAbierto(false)}>{texto}</NavLink></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

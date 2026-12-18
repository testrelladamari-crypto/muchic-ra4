import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Encabezado from './Encabezado.jsx';
import PiePagina from './PiePagina.jsx';
import useSesion from '../context/SesionContext.jsx';
import useCarrito from '../hooks/useCarrito.js';

/** Estructura común: enlace para saltar al contenido, encabezado, <main> y pie. */
export default function Layout() {
  const { usuario } = useSesion();
  const { cantidad } = useCarrito();
  const { pathname } = useLocation();
  const main = useRef(null);
  const primera = useRef(true);

  // En una SPA el navegador no mueve el foco al cambiar de página: lo hacemos nosotros (WCAG 2.4.3).
  useEffect(() => {
    if (primera.current) { primera.current = false; return; }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Encabezado usuario={usuario} cantidad={cantidad} />
      <main id="contenido" ref={main} tabIndex={-1}><Outlet /></main>
      <PiePagina />
    </>
  );
}

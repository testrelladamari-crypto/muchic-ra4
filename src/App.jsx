import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Inicio from './pages/Inicio.jsx';

// Carga diferida por ruta: reduce el JavaScript inicial (mejor rendimiento).
const Productos = lazy(() => import('./pages/Productos.jsx'));
const Empresas = lazy(() => import('./pages/Empresas.jsx'));
const Educacion = lazy(() => import('./pages/Educacion.jsx'));
const Nosotros = lazy(() => import('./pages/Nosotros.jsx'));
const Cuenta = lazy(() => import('./pages/Cuenta.jsx'));
const Carrito = lazy(() => import('./pages/Carrito.jsx'));
const Contacto = lazy(() => import('./pages/Contacto.jsx'));
const NoEncontrada = lazy(() => import('./pages/NoEncontrada.jsx'));

export default function App() {
  return (
    <Suspense fallback={<p className="ayuda contenedor" role="status">Cargando…</p>}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Inicio />} />
          <Route path="productos" element={<Productos />} />
          <Route path="empresas" element={<Empresas />} />
          <Route path="educacion" element={<Educacion />} />
          <Route path="nosotros" element={<Nosotros />} />
          <Route path="cuenta" element={<Cuenta />} />
          <Route path="carrito" element={<Carrito />} />
          <Route path="contacto" element={<Contacto />} />
          <Route path="*" element={<NoEncontrada />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

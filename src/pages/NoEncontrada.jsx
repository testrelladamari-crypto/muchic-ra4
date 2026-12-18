import { Link } from 'react-router-dom';
import useTitulo from '../hooks/useTitulo.js';

export default function NoEncontrada() {
  useTitulo('Página no encontrada');
  return (
    <section className="vacio contenedor">
      <h1>Página no encontrada</h1>
      <p>La dirección que abriste no existe o fue movida.</p>
      <Link className="btn" to="/">Volver al inicio</Link>
    </section>
  );
}

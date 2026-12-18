import { Link } from 'react-router-dom';

export default function PiePagina() {
  return (
    <footer className="footer">
      <div className="contenedor footer__grid">
        <div><strong>Muchic – Soto S.A.C.</strong><p>Pimentel, Lambayeque – Perú</p></div>
        <nav aria-label="Enlaces del pie">
          <Link to="/productos">Productos</Link> <Link to="/empresas">Empresas</Link>{' '}
          <Link to="/contacto">Contacto</Link> <Link to="/carrito">Mi carrito</Link>
        </nav>
        <p>&copy; 2026 Muchic. Prototipo académico – FTW, USS. Los pagos son simulados.</p>
      </div>
    </footer>
  );
}

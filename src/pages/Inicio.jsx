import { Link } from 'react-router-dom';
import { Catalogo } from '../services/api.js';
import ProductoCard from '../components/ProductoCard.jsx';
import useTitulo from '../hooks/useTitulo.js';

export default function Inicio() {
  useTitulo('Agua pura, vida mejor');
  return (
    <>
      <section className="hero" aria-labelledby="titulo-hero">
        <div className="hero__texto contenedor">
          <h1 id="titulo-hero">Agua pura,<br />vida mejor</h1>
          <p>Hidratación para tu hogar y tu empresa.</p>
          <Link to="/productos" className="btn">Comprar ahora</Link>
        </div>
        <div className="hero__imgs">
          <img src="/img/bidon-natural.webp" alt="Bidón Muchic agua natural" width="540" height="700" />
          <img src="/img/bidon-gasificada.webp" alt="Bidón Muchic agua gasificada" width="540" height="700" />
        </div>
      </section>

      <section className="beneficios contenedor" aria-label="Beneficios">
        <article><span aria-hidden="true">&#128666;</span><h2>Entrega a domicilio</h2><p>Rápida y segura</p></article>
        <article><span aria-hidden="true">&#128737;</span><h2>Compra fácil y segura</h2><p>Múltiples medios de pago</p></article>
        <article><span aria-hidden="true">&#127970;</span><h2>Atención a empresas</h2><p>Pedidos al por mayor</p></article>
      </section>

      <section className="productos contenedor" aria-labelledby="titulo-destacados">
        <h2 id="titulo-destacados">Nuestros productos</h2>
        <div className="grid-productos">
          {Catalogo.productos.map((p) => <ProductoCard key={p.id} producto={p} />)}
        </div>
        <p className="centrado"><Link to="/productos">Ver catálogo completo y buscar</Link></p>
      </section>

      <section className="empresas" aria-labelledby="titulo-ods-inicio">
        <div className="contenedor">
          <h2 id="titulo-ods-inicio">Agua que también educa</h2>
          <p>Proponemos llevar agua segura a colegios y apoyar el aprendizaje durante toda la vida (ODS 4).</p>
          <Link to="/educacion" className="btn">Conoce el programa Muchic Escuelas</Link>
        </div>
      </section>
    </>
  );
}

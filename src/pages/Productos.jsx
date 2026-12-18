import { useMemo, useState } from 'react';
import { Catalogo } from '../services/api.js';
import ProductoCard from '../components/ProductoCard.jsx';
import useTitulo from '../hooks/useTitulo.js';

export default function Productos() {
  useTitulo('Productos');
  const [texto, setTexto] = useState('');
  const lista = useMemo(() => {
    const t = texto.toLowerCase().trim();
    return Catalogo.productos.filter((p) => p.nombre.toLowerCase().includes(t));
  }, [texto]);

  return (
    <section className="productos contenedor">
      <h1>Nuestros productos</h1>
      <p className="nota-imagenes">Imágenes referenciales del catálogo.</p>
      <div className="campo buscar-productos">
        <label htmlFor="q">Buscar producto</label>
        <input id="q" type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Ej. gasificada" autoComplete="off" />
      </div>
      <p className="ayuda" role="status" aria-live="polite">
        {lista.length === 0 ? 'No hay productos que coincidan con tu búsqueda.' : `${lista.length} ${lista.length === 1 ? 'producto' : 'productos'}`}
      </p>
      <div className="grid-productos">
        {lista.map((p) => <ProductoCard key={p.id} producto={p} />)}
      </div>
    </section>
  );
}

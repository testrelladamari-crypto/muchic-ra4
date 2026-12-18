import { formatoSoles, Carrito } from '../services/api.js';
import { useAviso } from '../context/AvisoContext.jsx';
import Boton from './Boton.jsx';

const TAM = { natural: [540, 700], gasificada: [540, 700], dispensador: [540, 700] };

export default function ProductoCard({ producto }) {
  const avisar = useAviso();
  const [w, h] = TAM[producto.id] || [540, 700];
  return (
    <article className="card">
      <img src={producto.img} alt={producto.nombre} width={w} height={h} loading="lazy" decoding="async" />
      <h3>{producto.nombre}</h3>
      <p className="precio">{formatoSoles(producto.precio)}</p>
      <Boton className="btn--bloque" onClick={() => { Carrito.agregar(producto.id, 1); avisar(`Agregado: ${producto.nombre}`); }}
             aria-label={`Agregar al carrito: ${producto.nombre}`}>Agregar al carrito</Boton>
    </article>
  );
}

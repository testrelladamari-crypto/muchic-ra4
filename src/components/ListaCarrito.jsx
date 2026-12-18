import { formatoSoles } from '../services/api.js';
import Boton from './Boton.jsx';

/** Lista editable de los productos del carrito (props + callbacks hacia el padre). */
export default function ListaCarrito({ items, onCambiarCantidad, onQuitar, deshabilitado = false }) {
  return (
    <section className="carrito-lista" aria-labelledby="titulo-carrito">
      <h2 id="titulo-carrito">Tu carrito</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id} className="carrito-item">
            <img src={item.img} alt="" />
            <div className="carrito-item__info">
              <strong>{item.nombre}</strong>
              <span className="ayuda">
                {formatoSoles(item.precioUnit)} c/u
                {item.id === 'natural' && item.cantidad >= 10 && ' · descuento por volumen aplicado'}
              </span>
            </div>
            <div className="cantidad" role="group" aria-label={`Cantidad de ${item.nombre}`}>
              <button type="button" onClick={() => onCambiarCantidad(item.id, item.cantidad - 1)}
                      disabled={deshabilitado} aria-label={`Quitar una unidad de ${item.nombre}`}>−</button>
              <output aria-live="polite">{item.cantidad}</output>
              <button type="button" onClick={() => onCambiarCantidad(item.id, item.cantidad + 1)}
                      disabled={deshabilitado || item.cantidad >= 200} aria-label={`Agregar una unidad de ${item.nombre}`}>+</button>
            </div>
            <strong className="carrito-item__subtotal">{formatoSoles(item.subtotal)}</strong>
            <Boton variante="secundario" onClick={() => onQuitar(item.id)} disabled={deshabilitado}
                   aria-label={`Quitar ${item.nombre} del carrito`}>Quitar</Boton>
          </li>
        ))}
      </ul>
    </section>
  );
}

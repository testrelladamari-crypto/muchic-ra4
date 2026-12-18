import { formatoSoles } from '../services/api.js';

/** Resumen de compra que se actualiza en vivo según el carrito. */
export default function ResumenPedido({ items, total }) {
  return (
    <aside className="resumen" aria-labelledby="titulo-resumen">
      <h2 id="titulo-resumen">Resumen</h2>
      <dl aria-live="polite">
        {items.map((i) => (
          <div key={i.id} className="resumen__fila">
            <dt>{i.cantidad} × {i.nombre}</dt>
            <dd>{formatoSoles(i.subtotal)}</dd>
          </div>
        ))}
        <div className="resumen__fila"><dt>Entrega</dt><dd>Gratis</dd></div>
        <div className="resumen__fila resumen__total"><dt>Total</dt><dd>{formatoSoles(total)}</dd></div>
      </dl>
    </aside>
  );
}

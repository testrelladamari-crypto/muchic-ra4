import { Link } from 'react-router-dom';
import { formatoSoles } from '../services/api.js';
import Boton from './Boton.jsx';

/** Pantalla final: pago aprobado y aviso de contacto al número del cliente. */
export default function Confirmacion({ pedido, onSeguir }) {
  const { entrega, items, total, codigo, pago } = pedido;
  return (
    <section className="confirmacion" aria-labelledby="titulo-confirmacion">
      <div className="confirmacion__icono" aria-hidden="true">✓</div>
      <h1 id="titulo-confirmacion" tabIndex={-1} ref={(el) => el && el.focus()}>¡Pago aprobado!</h1>
      <p>
        Tu pedido <strong>{codigo}</strong> fue registrado. Nos comunicaremos contigo al{' '}
        <strong>{entrega.telefono}</strong> para coordinar la entrega en <strong>{entrega.direccion}, {entrega.distrito}</strong>.
      </p>
      <ul className="confirmacion__detalle">
        {items.map((i) => (<li key={i.id}>{i.cantidad} × {i.nombre} — {formatoSoles(i.subtotal)}</li>))}
      </ul>
      <p className="confirmacion__total">Total pagado: {formatoSoles(total)} <span className="ayuda">(ref. {pago.referencia})</span></p>
      <div className="acciones acciones--centro">
        <Link className="btn" to="/productos">Seguir comprando</Link>
        <Boton variante="secundario" onClick={onSeguir}>Ver mis pedidos</Boton>
      </div>
    </section>
  );
}

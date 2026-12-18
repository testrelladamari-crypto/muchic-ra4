import { useState } from 'react';
import { Link } from 'react-router-dom';
import useSesion from '../context/SesionContext.jsx';
import useCarrito from '../hooks/useCarrito.js';
import useTitulo from '../hooks/useTitulo.js';
import ListaCarrito from '../components/ListaCarrito.jsx';
import ResumenPedido from '../components/ResumenPedido.jsx';
import FormularioCheckout from '../components/FormularioCheckout.jsx';
import Confirmacion from '../components/Confirmacion.jsx';
import HistorialPedidos from '../components/HistorialPedidos.jsx';
import Alerta from '../components/Alerta.jsx';

export default function Carrito() {
  useTitulo('Mi carrito');
  const { usuario, cargando } = useSesion();
  const { items, total, cambiarCantidad, quitar } = useCarrito();
  const [pedidoPagado, setPedidoPagado] = useState(null);
  const [version, setVersion] = useState(0);

  function alPagar(pedido) { setPedidoPagado(pedido); setVersion((v) => v + 1); }

  function contenido() {
    if (cargando) return <p className="ayuda" role="status">Cargando…</p>;
    if (pedidoPagado) return <Confirmacion pedido={pedidoPagado} onSeguir={() => setPedidoPagado(null)} />;
    if (items.length === 0) {
      return (
        <section className="vacio">
          <h1>Tu carrito está vacío</h1>
          <p>Agrega bidones o dispensadores desde el catálogo.</p>
          <Link className="btn" to="/productos">Ver productos</Link>
        </section>
      );
    }
    return (
      <div className="pedido__layout">
        <div className="pedido__principal">
          <h1 className="sr-only">Carrito y pago</h1>
          <ListaCarrito items={items} onCambiarCantidad={cambiarCantidad} onQuitar={quitar} />
          {usuario ? (
            <FormularioCheckout usuario={usuario} items={items} total={total} onPagado={alPagar} />
          ) : (
            <Alerta tipo="error">
              Para pagar necesitas una cuenta.{' '}
              <Link to="/cuenta" state={{ volver: '/carrito' }}><u>Inicia sesión o crea una cuenta</u></Link> y volverás aquí con tu carrito intacto.
            </Alerta>
          )}
        </div>
        <ResumenPedido items={items} total={total} />
      </div>
    );
  }

  return (
    <div className="contenedor pedido">
      {contenido()}
      {usuario && !cargando && <HistorialPedidos version={version} />}
    </div>
  );
}

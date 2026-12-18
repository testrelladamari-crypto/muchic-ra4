import { useEffect, useState } from 'react';
import { API, formatoSoles } from '../services/api.js';

const formatoFecha = (iso) =>
  new Date(iso).toLocaleString('es-PE', { dateStyle: 'medium', timeStyle: 'short' });

/** Lista los pedidos del usuario desde la base de datos (se vuelve a cargar cuando cambia "version"). */
export default function HistorialPedidos({ version }) {
  const [pedidos, setPedidos] = useState([]);
  const [estado, setEstado] = useState('cargando');   // 'cargando' | 'listo' | 'error'

  useEffect(() => {
    let activo = true;
    setEstado('cargando');
    API.listarPedidos()
      .then((lista) => { if (activo) { setPedidos(lista); setEstado('listo'); } })
      .catch(() => { if (activo) setEstado('error'); });
    return () => { activo = false; };
  }, [version]);

  return (
    <section className="historial" aria-labelledby="titulo-historial">
      <h2 id="titulo-historial">Mis pedidos</h2>
      {estado === 'cargando' && <p className="ayuda">Cargando tus pedidos…</p>}
      {estado === 'error' && <p className="error">No pudimos cargar tus pedidos. Actualiza la página.</p>}
      {estado === 'listo' && pedidos.length === 0 && <p className="ayuda">Aún no tienes pedidos.</p>}
      {estado === 'listo' && pedidos.length > 0 && (
        <div className="tabla-wrap">
          <table>
            <caption className="sr-only">Historial de pedidos</caption>
            <thead>
              <tr><th scope="col">Código</th><th scope="col">Fecha</th><th scope="col">Productos</th><th scope="col">Total</th><th scope="col">Estado</th></tr>
            </thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.codigo}>
                  <td>{p.codigo}</td>
                  <td>{formatoFecha(p.creado)}</td>
                  <td>{p.items.map((i) => `${i.cantidad} × ${i.nombre}`).join(', ')}</td>
                  <td>{formatoSoles(p.total)}</td>
                  <td><span className="etiqueta">{p.estado}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

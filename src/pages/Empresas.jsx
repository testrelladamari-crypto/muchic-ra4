import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Catalogo, Validaciones, formatoSoles } from '../services/api.js';
import useTitulo from '../hooks/useTitulo.js';

export default function Empresas() {
  useTitulo('Para empresas');
  const [cantidad, setCantidad] = useState('20');
  const error = Validaciones.cantidad(cantidad, 1, 200);
  const n = Number(cantidad);
  const unitario = error ? 0 : Catalogo.precioUnitario('natural', n);

  return (
    <section className="empresas">
      <div className="contenedor">
        <h1>Para empresas</h1>
        <p>Abastecemos oficinas, colegios y negocios con entregas programadas.</p>
        <ul>
          <li>Entregas semanales o quincenales</li>
          <li>Factura electrónica</li>
          <li>Descuento por volumen</li>
        </ul>
        <div className="tabla-wrap">
          <table>
            <caption>Precio referencial por bidón (agua natural)</caption>
            <thead><tr><th scope="col">Cantidad</th><th scope="col">Precio unitario</th></tr></thead>
            <tbody>
              <tr><td>1 – 9</td><td>S/ 12.00</td></tr>
              <tr><td>10 – 29</td><td>S/ 11.00</td></tr>
              <tr><td>30 a más</td><td>S/ 10.00</td></tr>
            </tbody>
          </table>
        </div>

        <div className="calculadora" role="group" aria-labelledby="titulo-calc">
          <h2 id="titulo-calc">Calcula tu pedido</h2>
          <div className={`campo${error ? ' campo--error' : ''}`}>
            <label htmlFor="calc-cantidad">Bidones de agua natural 20 L</label>
            <input id="calc-cantidad" type="number" inputMode="numeric" min="1" max="200" value={cantidad}
                   onChange={(e) => setCantidad(e.target.value)} aria-invalid={Boolean(error)}
                   aria-describedby={error ? 'calc-error' : undefined} />
            {error && <p className="error" id="calc-error">{error}</p>}
          </div>
          <p role="status" aria-live="polite" className="calculadora__total">
            {!error && <>Precio unitario {formatoSoles(unitario)} · Total <strong>{formatoSoles(unitario * n)}</strong></>}
          </p>
        </div>
        <p><Link className="btn" to="/contacto">Solicitar cotización</Link></p>
      </div>
    </section>
  );
}

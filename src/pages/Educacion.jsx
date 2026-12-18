import { INDICADORES } from '../services/bancoMundial.js';
import useIndicador from '../hooks/useIndicador.js';
import useTitulo from '../hooks/useTitulo.js';
import { Link } from 'react-router-dom';
import Boton from '../components/Boton.jsx';

function TarjetaIndicador({ indicador }) {
  const { estado, dato, mensaje, reintentar } = useIndicador(indicador.codigo);
  return (
    <article className="indicador" aria-busy={estado === 'cargando'}>
      <h3>{indicador.titulo}</h3>
      {estado === 'cargando' && <p role="status">Cargando datos…</p>}
      {estado === 'ok' && (
        <p role="status"><span className="indicador__valor">{dato.valor.toFixed(1)}</span> {indicador.unidad}
          <span className="ayuda"> · dato de {dato.anio}</span></p>
      )}
      {estado === 'error' && (
        <div role="alert" className="alerta alerta--error">
          <p>{mensaje}</p>
          <Boton variante="secundario" onClick={reintentar}>Reintentar</Boton>
        </div>
      )}
    </article>
  );
}

export default function Educacion() {
  useTitulo('Educación y ODS 4');
  return (
    <>
      <section className="contenedor pagina-texto">
        <h1>Muchic Escuelas: agua segura para aprender mejor</h1>
        <p>El <strong>ODS 4</strong> busca una educación inclusiva, equitativa y de calidad, con oportunidades de aprendizaje durante toda la vida. El <strong>ODS 9</strong> promueve la innovación y la infraestructura. Esta tienda web los une con una propuesta concreta para las instituciones educativas a las que ya abastecemos.</p>

        <h2>Problema identificado</h2>
        <p>Muchas aulas de nuestro entorno no cuentan con un punto de hidratación confiable, y las instituciones tienen dificultades para comprar de forma ordenada, comparar precios y llevar un registro de sus pedidos. Esto resta tiempo y recursos a la labor educativa.</p>

        <h2>Solución propuesta</h2>
        <ul className="lista-simple">
          <li>Pedidos programados para colegios con descuento por volumen y factura electrónica.</li>
          <li>Cotización en línea con validación de RUC, sin llamadas ni esperas.</li>
          <li>Historial de pedidos para que la dirección del colegio controle su consumo.</li>
          <li>Sitio accesible (WCAG 2.1 AA), usable en celular y con teclado, para que cualquier persona pueda comprar.</li>
        </ul>
        <p><Link className="btn" to="/contacto">Cotizar para mi colegio</Link></p>
      </section>

      <section className="empresas" aria-labelledby="titulo-datos">
        <div className="contenedor">
          <h2 id="titulo-datos">El contexto educativo del Perú en datos</h2>
          <p className="ayuda">Datos más recientes publicados por el Banco Mundial (API pública), consultados en tiempo real.</p>
          <div className="grid-indicadores">
            {INDICADORES.map((i) => <TarjetaIndicador key={i.codigo} indicador={i} />)}
          </div>
        </div>
      </section>
    </>
  );
}

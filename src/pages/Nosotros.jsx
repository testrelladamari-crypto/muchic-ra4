import useTitulo from '../hooks/useTitulo.js';

export default function Nosotros() {
  useTitulo('Nosotros');
  return (
    <>
      <section className="nosotros contenedor">
        <h1>Nosotros</h1>
        <p>Muchic – Soto S.A.C. es una empresa dedicada a la distribución de agua en bidones. Nuestro objetivo es que comprar agua sea tan simple como hacer clic: sin llamadas, sin esperas.</p>
      </section>
      <section className="faq contenedor" aria-labelledby="titulo-faq">
        <h2 id="titulo-faq">Preguntas frecuentes</h2>
        <details><summary>¿En cuánto tiempo llega mi pedido?</summary><p>Entre 1 y 2 días hábiles.</p></details>
        <details><summary>¿Qué medios de pago aceptan?</summary><p>Yape, Plin, tarjeta de débito/crédito y transferencia bancaria.</p></details>
      </section>
    </>
  );
}

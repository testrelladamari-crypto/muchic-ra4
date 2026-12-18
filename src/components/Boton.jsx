/** Botón reutilizable. variante: 'primario' | 'secundario' */
export default function Boton({ children, variante = 'primario', tipo = 'button', ...resto }) {
  const clase = variante === 'secundario' ? 'btn btn--sec' : 'btn';
  return (
    <button type={tipo} className={clase} {...resto}>
      {children}
    </button>
  );
}

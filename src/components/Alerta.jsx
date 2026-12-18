/**
 * Mensaje de retroalimentación. tipo: 'exito' | 'error'
 * Los errores usan role="alert" (se anuncian de inmediato); los éxitos usan role="status".
 */
export default function Alerta({ tipo = 'exito', children, onCerrar }) {
  return (
    <div className={`alerta alerta--${tipo} alerta--react`} role={tipo === 'error' ? 'alert' : 'status'}>
      <span>{children}</span>
      {onCerrar && (
        <button type="button" className="alerta__cerrar" onClick={onCerrar} aria-label="Cerrar mensaje">
          &times;
        </button>
      )}
    </div>
  );
}

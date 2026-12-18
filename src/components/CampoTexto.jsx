/**
 * Campo de texto reutilizable (input) con etiqueta, ayuda y mensaje de error accesibles.
 * Props: id, label, name, value, onChange, onBlur, error, valido, ayuda, requerido, tipo, ...resto
 */
export default function CampoTexto({
  id, label, name, value, onChange, onBlur, error = '', valido = false,
  ayuda, requerido = true, tipo = 'text', ...resto
}) {
  const idError = `${id}-error`;
  const idAyuda = `${id}-ayuda`;
  const describedBy = [ayuda && idAyuda, error && idError].filter(Boolean).join(' ') || undefined;
  const clase = `campo${error ? ' campo--error' : ''}${valido ? ' campo--ok' : ''}`;

  return (
    <div className={clase}>
      <label htmlFor={id}>
        {label} {requerido && <span className="req" aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={tipo}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={requerido}
        aria-required={requerido}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        {...resto}
      />
      {ayuda && <p className="ayuda" id={idAyuda}>{ayuda}</p>}
      {error && <p className="error" id={idError}>{error}</p>}
    </div>
  );
}

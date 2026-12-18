/**
 * Lista desplegable reutilizable.
 * Props: id, label, name, value, onChange, onBlur, error, valido, opciones [{valor, texto}], placeholder
 */
export default function CampoSelect({
  id, label, name, value, onChange, onBlur, error = '', valido = false,
  opciones, placeholder = 'Selecciona…', requerido = true
}) {
  const idError = `${id}-error`;
  const clase = `campo${error ? ' campo--error' : ''}${valido ? ' campo--ok' : ''}`;

  return (
    <div className={clase}>
      <label htmlFor={id}>
        {label} {requerido && <span className="req" aria-hidden="true">*</span>}
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={requerido}
        aria-required={requerido}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? idError : undefined}
      >
        <option value="">{placeholder}</option>
        {opciones.map((o) => (
          <option key={o.valor} value={o.valor}>{o.texto}</option>
        ))}
      </select>
      {error && <p className="error" id={idError}>{error}</p>}
    </div>
  );
}

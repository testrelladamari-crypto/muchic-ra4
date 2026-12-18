/**
 * Casilla de verificación reutilizable.
 * Nota: el hook entrega el valor booleano en la prop "value".
 */
export default function CampoCheckbox({ id, name, value, onChange, onBlur, error = '', children }) {
  const idError = `${id}-error`;
  return (
    <div className={`campo campo--check${error ? ' campo--error' : ''}`}>
      <label className="check" htmlFor={id}>
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={Boolean(value)}
          onChange={onChange}
          onBlur={onBlur}
          required
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? idError : undefined}
        />
        <span>{children}</span>
      </label>
      {error && <p className="error" id={idError}>{error}</p>}
    </div>
  );
}

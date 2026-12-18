/** Área de texto con contador de caracteres restantes. */
export default function CampoAreaTexto({ id, label, name, value, onChange, onBlur, error = '', valido = false, max = 300, ...resto }) {
  const idError = `${id}-error`;
  const idContador = `${id}-contador`;
  const restantes = max - value.length;
  return (
    <div className={`campo${error ? ' campo--error' : ''}${valido ? ' campo--ok' : ''}`}>
      <label htmlFor={id}>{label} <span className="req" aria-hidden="true">*</span></label>
      <textarea id={id} name={name} rows="4" value={value} onChange={onChange} onBlur={onBlur} required aria-required="true"
                aria-invalid={Boolean(error)} aria-describedby={`${idContador}${error ? ' ' + idError : ''}`} {...resto} />
      <p className={`ayuda${restantes < 0 ? ' contador--limite' : ''}`} id={idContador}>{restantes} caracteres restantes</p>
      {error && <p className="error" id={idError}>{error}</p>}
    </div>
  );
}

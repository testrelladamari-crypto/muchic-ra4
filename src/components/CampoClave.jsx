import { useState } from 'react';

/** Contraseña con botón Mostrar/Ocultar accesible. */
export default function CampoClave({ id, label, name, value, onChange, onBlur, error = '', valido = false, ayuda, autoComplete }) {
  const [visible, setVisible] = useState(false);
  const idError = `${id}-error`;
  const idAyuda = `${id}-ayuda`;
  const describedBy = [ayuda && idAyuda, error && idError].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`campo${error ? ' campo--error' : ''}${valido ? ' campo--ok' : ''}`}>
      <label htmlFor={id}>{label} <span className="req" aria-hidden="true">*</span></label>
      <div className="campo__clave">
        <input id={id} name={name} type={visible ? 'text' : 'password'} value={value} onChange={onChange} onBlur={onBlur}
               autoComplete={autoComplete} required aria-required="true" aria-invalid={Boolean(error)} aria-describedby={describedBy} />
        <button type="button" className="btn-link" aria-pressed={visible} aria-controls={id}
                onClick={() => setVisible((v) => !v)}>{visible ? 'Ocultar' : 'Mostrar'}</button>
      </div>
      {ayuda && <p className="ayuda" id={idAyuda}>{ayuda}</p>}
      {error && <p className="error" id={idError}>{error}</p>}
    </div>
  );
}

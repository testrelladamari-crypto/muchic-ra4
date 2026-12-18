import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const AvisoContext = createContext(() => {});

/** Aviso emergente (toast) anunciado a lectores de pantalla con role="status". */
export function AvisoProvider({ children }) {
  const [texto, setTexto] = useState('');
  const [visible, setVisible] = useState(false);
  const temporizador = useRef();

  const avisar = useCallback((mensaje) => {
    setTexto(mensaje);
    setVisible(true);
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setVisible(false), 2600);
  }, []);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  return (
    <AvisoContext.Provider value={avisar}>
      {children}
      <div className={`toast${visible ? ' toast--visible' : ''}`} role="status" aria-live="polite">{texto}</div>
    </AvisoContext.Provider>
  );
}

export const useAviso = () => useContext(AvisoContext);

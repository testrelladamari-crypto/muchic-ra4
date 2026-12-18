import { useCallback, useEffect, useState } from 'react';
import { obtenerIndicador } from '../services/bancoMundial.js';

/** Carga un indicador con estados: 'cargando' | 'ok' | 'error'. Permite reintentar. */
export default function useIndicador(codigo) {
  const [estado, setEstado] = useState({ estado: 'cargando', dato: null, mensaje: '' });
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const control = new AbortController();
    setEstado({ estado: 'cargando', dato: null, mensaje: '' });
    obtenerIndicador(codigo, control.signal)
      .then((dato) => setEstado({ estado: 'ok', dato, mensaje: '' }))
      .catch((e) => { if (e.name !== 'AbortError') setEstado({ estado: 'error', dato: null, mensaje: e.message }); });
    return () => control.abort();
  }, [codigo, intento]);

  const reintentar = useCallback(() => setIntento((n) => n + 1), []);
  return { ...estado, reintentar };
}

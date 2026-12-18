import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { API } from '../services/api.js';

const SesionContext = createContext({ usuario: null, cargando: true });

/** Context API: mantiene al usuario de la sesión sincronizado con la base de datos para toda la app. */
export function SesionProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let activo = true;
    API.usuarioActual()
      .then((u) => { if (activo) setUsuario(u); })
      .catch(() => { if (activo) setUsuario(null); })
      .finally(() => { if (activo) setCargando(false); });
    const cancelar = API.onCambioSesion((u) => { if (activo) setUsuario(u); });
    return () => { activo = false; cancelar(); };
  }, []);

  const valor = useMemo(() => ({ usuario, cargando }), [usuario, cargando]);
  return <SesionContext.Provider value={valor}>{children}</SesionContext.Provider>;
}

export default function useSesion() {
  return useContext(SesionContext);
}

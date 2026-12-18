import { useCallback, useMemo, useState } from 'react';

/**
 * Hook reutilizable para manejar formularios controlados.
 * @param {Object} valoresIniciales  estado inicial de los campos (puede venir de un borrador)
 * @param {Function} validar         (valores) => { campo: mensaje } (solo errores)
 * @param {Object} valoresVacios     valores a los que vuelve reiniciar() (por defecto, los iniciales)
 */
export default function useFormulario(valoresIniciales, validar, valoresVacios = valoresIniciales) {
  const [valores, setValores] = useState(valoresIniciales);
  const [tocados, setTocados] = useState({});

  // Los errores se derivan del estado: no se guardan aparte
  const errores = useMemo(() => validar(valores), [valores, validar]);
  const esValido = Object.keys(errores).length === 0;

  const manejarCambio = useCallback((e) => {
    const { name, type, value, checked } = e.target;
    setValores((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }, []);

  const manejarBlur = useCallback((e) => {
    const { name } = e.target;
    setTocados((prev) => ({ ...prev, [name]: true }));
  }, []);

  /** Props listas para pasar a un componente de campo: <CampoTexto {...campo('dni')} /> */
  const campo = (nombre) => ({
    name: nombre,
    value: valores[nombre],
    onChange: manejarCambio,
    onBlur: manejarBlur,
    error: tocados[nombre] ? errores[nombre] || '' : '',
    valido: Boolean(tocados[nombre]) && !errores[nombre]
  });

  /** Marca todos los campos como tocados; devuelve el nombre del primer campo con error (o null). */
  const validarTodo = () => {
    setTocados(Object.fromEntries(Object.keys(valoresIniciales).map((n) => [n, true])));
    const primero = Object.keys(valoresIniciales).find((n) => errores[n]);
    return primero ?? null;
  };

  const reiniciar = useCallback(() => {
    setValores(valoresVacios);
    setTocados({});
  }, [valoresVacios]);

  return { valores, errores, esValido, campo, validarTodo, reiniciar };
}

import { useEffect } from 'react';

/** Título de pestaña por página (WCAG 2.4.2). */
export default function useTitulo(titulo) {
  useEffect(() => { document.title = `${titulo} | Muchic`; }, [titulo]);
}

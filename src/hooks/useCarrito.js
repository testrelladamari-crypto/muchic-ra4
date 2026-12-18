import { useEffect, useState } from 'react';
import { Carrito } from '../services/api.js';

/** Estado reactivo del carrito: se actualiza con el evento "carrito:cambio". */
export default function useCarrito() {
  const [items, setItems] = useState(() => Carrito.detalle());

  useEffect(() => {
    const actualizar = () => setItems(Carrito.detalle());
    document.addEventListener('carrito:cambio', actualizar);
    return () => document.removeEventListener('carrito:cambio', actualizar);
  }, []);

  return {
    items,
    total: items.reduce((acc, i) => acc + i.subtotal, 0),
    cantidad: items.reduce((acc, i) => acc + i.cantidad, 0),
    cambiarCantidad: Carrito.cambiarCantidad,
    quitar: Carrito.quitar,
    vaciar: Carrito.vaciar
  };
}

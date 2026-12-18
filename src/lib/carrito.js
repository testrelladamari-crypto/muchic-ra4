/* =========================================================
   carrito.js
   Carrito de compras guardado en el navegador (localStorage).
   Cada cambio emite el evento "carrito:cambio" en document,
   que escuchan tanto el sitio como los componentes React.
   Depende de catalogo.js
   ========================================================= */
window.MuchicCarrito = (() => {
  const CLAVE = 'muchic_carrito';
  const MAX_POR_PRODUCTO = 200;
  let memoria = [];                       // respaldo si localStorage no está disponible

  function leer() {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE));
      return Array.isArray(datos) ? datos : [];
    } catch {
      return memoria;
    }
  }

  function guardar(items) {
    memoria = items;
    try { localStorage.setItem(CLAVE, JSON.stringify(items)); } catch { /* sin almacenamiento */ }
    document.dispatchEvent(new CustomEvent('carrito:cambio'));
  }

  const limitar = (n) => Math.max(0, Math.min(MAX_POR_PRODUCTO, Math.floor(Number(n) || 0)));

  function agregar(id, cantidad = 1) {
    if (!window.MuchicCatalogo.buscar(id)) return;
    const items = leer();
    const existente = items.find(i => i.id === id);
    if (existente) existente.cantidad = limitar(existente.cantidad + cantidad);
    else items.push({ id, cantidad: limitar(cantidad) });
    guardar(items);
  }

  function cambiarCantidad(id, cantidad) {
    const n = limitar(cantidad);
    const items = leer().filter(i => i.id !== id || n > 0)
                        .map(i => (i.id === id ? { id, cantidad: n } : i));
    guardar(items);
  }

  const quitar = (id) => guardar(leer().filter(i => i.id !== id));
  const vaciar = () => guardar([]);

  /** Items con nombre, imagen, precio unitario (con descuento por volumen) y subtotal. */
  function detalle() {
    const C = window.MuchicCatalogo;
    return leer()
      .filter(i => C.buscar(i.id))
      .map(i => {
        const p = C.buscar(i.id);
        return {
          id: i.id, nombre: p.nombre, img: p.img, cantidad: i.cantidad,
          precioUnit: C.precioUnitario(i.id, i.cantidad),
          subtotal: C.subtotal(i.id, i.cantidad)
        };
      });
  }

  const cantidadTotal = () => leer().reduce((acc, i) => acc + i.cantidad, 0);
  const total = () => detalle().reduce((acc, i) => acc + i.subtotal, 0);

  // Si el carrito cambia en otra pestaña, se avisa a esta también
  window.addEventListener('storage', (e) => {
    if (e.key === CLAVE) document.dispatchEvent(new CustomEvent('carrito:cambio'));
  });

  return { agregar, cambiarCantidad, quitar, vaciar, detalle, cantidadTotal, total };
})();

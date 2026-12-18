/* =========================================================
   catalogo.js
   Productos y precios de Muchic (fuente única para el sitio y para React).
   ========================================================= */
window.MuchicCatalogo = (() => {
  const productos = [
    { id: 'natural', nombre: 'Bidón Muchic Agua Natural 20 L', precio: 12.0, img: '/img/bidon-natural.webp', escalonado: true },
    { id: 'gasificada', nombre: 'Bidón Muchic Agua Gasificada 20 L', precio: 15.0, img: '/img/bidon-gasificada.webp', escalonado: false },
    { id: 'dispensador', nombre: 'Dispensador Manual', precio: 25.0, img: '/img/dispensador.webp', escalonado: false }
  ];

  // Descuento por volumen (solo agua natural): [cantidad mínima, precio unitario]
  const escalaNatural = [[30, 10.0], [10, 11.0], [1, 12.0]];

  const buscar = (id) => productos.find(p => p.id === id) || null;

  function precioUnitario(id, cantidad) {
    const p = buscar(id);
    if (!p) return 0;
    if (!p.escalonado) return p.precio;
    const tramo = escalaNatural.find(([minimo]) => cantidad >= minimo);
    return tramo ? tramo[1] : p.precio;
  }

  const subtotal = (id, cantidad) => precioUnitario(id, cantidad) * cantidad;
  const formatoSoles = (monto) => `S/ ${Number(monto).toFixed(2)}`;

  return { productos, buscar, precioUnitario, subtotal, formatoSoles };
})();

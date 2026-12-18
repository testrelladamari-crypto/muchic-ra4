// Puente hacia la capa de datos compartida (sesión, carrito, pedidos, consultas).
import { API, Carrito, Catalogo, Validaciones } from '../lib/index.js';

export { API, Carrito, Catalogo, Validaciones };
export const formatoSoles = (monto) => Catalogo.formatoSoles(monto);

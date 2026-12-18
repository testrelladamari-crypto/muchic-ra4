// El orden importa: cada módulo se registra en window y depende del anterior.
import './env.js';
import './catalogo.js';
import './carrito.js';
import './validaciones.js';
import './api.js';

export const API = window.MuchicAPI;
export const Carrito = window.MuchicCarrito;
export const Catalogo = window.MuchicCatalogo;
export const Validaciones = window.Validaciones;

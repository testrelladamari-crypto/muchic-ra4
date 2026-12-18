# Muchic – Soto S.A.C. (RA4 · Fundamentos de Tecnología Web)

Aplicación web de venta de bidones de agua, hecha con **React + React Router + Vite**.
Incluye 8 páginas con rutas, 4 formularios validados, carrito y pago simulado, consumo de API REST
(Banco Mundial) y base de datos opcional en Supabase. Cumple WCAG 2.1 AA (auditada con axe-core).
Relación con el ODS 4: página **Educación** (programa "Muchic Escuelas").

## Comandos
    npm install
    npm run dev          # desarrollo en http://localhost:5173
    npm run build        # genera dist/
    npm run preview      # prueba la versión de producción
    npm test             # accesibilidad (axe) + formularios
    npm run test:logica  # precios, carrito, validaciones, sesión, pago

## Rutas
`/` Inicio · `/productos` · `/empresas` · `/educacion` · `/nosotros` · `/cuenta` · `/carrito` · `/contacto`

## Base de datos (opcional)
Sin configurar nada funciona en modo local (localStorage). Para Supabase: sigue `supabase/LEEME.md`,
copia `.env.example` a `.env` y pega `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`
(en Netlify/Vercel van en *Environment variables*).

## Despliegue
- **Netlify:** conectar el repo; usa `netlify.toml` (build `npm run build`, carpeta `dist`).
- **Vercel:** importar el repo; usa `vercel.json`.
Ambos configuran el fallback de la SPA y cabeceras de seguridad (HTTPS/HSTS, CSP, nosniff).

## Datos de prueba
- Tarjeta aprobada `4242 4242 4242 4242` (fecha futura, CVV 3 dígitos) · rechazada `4000 0000 0000 0002`
- Yape / Plin: código de 6 dígitos · Transferencia: operación de 6 a 12 dígitos
- RUC válido: `20131312955`

## Estructura
    src/pages/        una por ruta (Inicio, Productos, Empresas, Educacion, Nosotros, Cuenta, Carrito, Contacto)
    src/components/   Layout, Encabezado, campos de formulario, checkout, historial…
    src/context/      SesionContext y AvisoContext (Context API)
    src/hooks/        useCarrito, useFormulario, useIndicador, useTitulo
    src/services/     api.js (datos) y bancoMundial.js (fetch REST)
    src/lib/          catálogo, carrito, validaciones y capa de datos local/Supabase
    supabase/         schema.sql con políticas RLS
    tests/            axe-core + pruebas de formularios

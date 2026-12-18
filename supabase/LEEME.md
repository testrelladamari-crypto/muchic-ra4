# Conectar la base de datos en línea (Supabase, plan gratuito, sin tarjeta)

1. Entra a https://supabase.com, crea una cuenta y pulsa **New project** (cualquier nombre y región, anota la contraseña de la base).
2. Cuando el proyecto esté listo, ve a **SQL Editor → New query**, pega todo el contenido de `schema.sql` y pulsa **Run**.
3. Ve a **Authentication → Providers → Email** y **desactiva "Confirm email"** (así las cuentas de prueba entran de inmediato, sin revisar correo). Guarda.
4. Ve a **Project Settings → API** y copia:
   - **Project URL**
   - **anon / publishable key** (la clave *pública*; nunca uses la `service_role`)
5. Pégalas en `js/config.js`:
   ```js
   window.MUCHIC_CONFIG = {
     SUPABASE_URL: 'https://TU-PROYECTO.supabase.co',
     SUPABASE_ANON_KEY: 'TU-CLAVE-ANON'
   };
   ```
6. Recarga el sitio. Para comprobarlo: crea una cuenta, haz un pedido y mira **Table Editor → pedidos** (y **Authentication → Users**) en el panel de Supabase.

Seguridad: la clave anon es pública por diseño; lo que protege los datos son las políticas RLS de `schema.sql`
(cada usuario solo ve y crea sus propios pedidos; las consultas solo se pueden enviar, no leer desde la web).
Si `config.js` queda vacío, el sitio usa un modo local (localStorage) para que todo funcione igual sin internet.

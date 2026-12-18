import { createClient } from '@supabase/supabase-js';
/* =========================================================
   api.js
   Capa de acceso a datos de Muchic. Expone window.MuchicAPI.

   Dos "backends" con la MISMA interfaz:
   - supabase : base de datos y autenticación reales en línea (plan gratuito).
   - local    : simulación en localStorage (para probar sin internet ni cuenta).
   Se elige automáticamente según js/config.js.

   Todas las funciones devuelven Promesas y, si algo falla, lanzan
   un Error con un mensaje listo para mostrar al usuario.
   ========================================================= */
window.MuchicAPI = (() => {
  const cfg = window.MUCHIC_CONFIG || {};
  const hayCredenciales = Boolean(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY);
  const usaSupabase = hayCredenciales;

  const espera = (ms) => new Promise(r => setTimeout(r, ms));
  const nuevoCodigo = () => `MUC-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  /* ---------- Pago simulado (igual en ambos modos) ---------- */
  // Tarjeta de prueba aprobada: 4242 4242 4242 4242
  // Tarjeta de prueba rechazada: 4000 0000 0000 0002
  async function procesarPago({ medio, monto, numeroTarjeta = '' }) {
    await espera(1500);
    const digitos = String(numeroTarjeta).replace(/\D/g, '');
    if (medio === 'tarjeta' && digitos === '4000000000000002') {
      throw new Error('Tu banco rechazó la tarjeta (simulación). Prueba con otra tarjeta o medio de pago.');
    }
    if (!(monto > 0)) throw new Error('El monto a pagar no es válido.');
    return {
      aprobado: true,
      referencia: `PAY-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      ultimos4: medio === 'tarjeta' ? digitos.slice(-4) : null
    };
  }

  /* =======================================================
     BACKEND LOCAL (localStorage)
     ======================================================= */
  function crearBackendLocal() {
    const K = { usuarios: 'muchic_db_usuarios', sesion: 'muchic_db_sesion', pedidos: 'muchic_db_pedidos', consultas: 'muchic_db_consultas' };
    const leer = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } };
    const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { throw new Error('No se pudo guardar en el navegador.'); } };
    const oyentes = [];
    const avisar = (u) => oyentes.forEach(cb => cb(u));

    // Solo para la demo: en un sistema real la contraseña NUNCA se guarda en el cliente.
    async function resumen(texto) {
      if (window.crypto && crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
      return btoa(unescape(encodeURIComponent(texto)));
    }

    const publico = (u) => u && { id: u.id, correo: u.correo, nombre: u.nombre, telefono: u.telefono };
    const usuarioPorId = (id) => leer(K.usuarios, []).find(u => u.id === id);

    function exigirSesion() {
      const u = usuarioPorId(leer(K.sesion, null));
      if (!u) throw new Error('Debes iniciar sesión para continuar.');
      return u;
    }

    return {
      modo: 'local',
      async registrar({ nombre, telefono, correo, clave }) {
        await espera(400);
        const usuarios = leer(K.usuarios, []);
        const mail = correo.trim().toLowerCase();
        if (usuarios.some(u => u.correo === mail)) throw new Error('Ya existe una cuenta con ese correo.');
        const u = { id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), nombre: nombre.trim(), telefono, correo: mail, clave: await resumen(clave) };
        usuarios.push(u);
        escribir(K.usuarios, usuarios);
        escribir(K.sesion, u.id);
        avisar(publico(u));
        return { usuario: publico(u), requiereConfirmacion: false };
      },
      async iniciarSesion(correo, clave) {
        await espera(400);
        const u = leer(K.usuarios, []).find(x => x.correo === correo.trim().toLowerCase());
        if (!u || u.clave !== await resumen(clave)) throw new Error('Correo o contraseña incorrectos.');
        escribir(K.sesion, u.id);
        avisar(publico(u));
        return publico(u);
      },
      async cerrarSesion() { escribir(K.sesion, null); avisar(null); },
      async usuarioActual() { return publico(usuarioPorId(leer(K.sesion, null))) || null; },
      onCambioSesion(cb) {
        oyentes.push(cb);
        const alStorage = (e) => { if (e.key === K.sesion) cb(publico(usuarioPorId(leer(K.sesion, null))) || null); };
        window.addEventListener('storage', alStorage);
        return () => { oyentes.splice(oyentes.indexOf(cb), 1); window.removeEventListener('storage', alStorage); };
      },
      async crearPedido({ items, total, entrega, pago }) {
        await espera(300);
        const u = exigirSesion();
        const pedido = { codigo: nuevoCodigo(), userId: u.id, items, total, entrega, pago, estado: 'pagado', creado: new Date().toISOString() };
        escribir(K.pedidos, [...leer(K.pedidos, []), pedido]);
        return pedido;
      },
      async listarPedidos() {
        await espera(200);
        const u = exigirSesion();
        return leer(K.pedidos, []).filter(p => p.userId === u.id).sort((a, b) => b.creado.localeCompare(a.creado));
      },
      async enviarConsulta(datos) {
        await espera(400);
        escribir(K.consultas, [...leer(K.consultas, []), { ...datos, creado: new Date().toISOString() }]);
      }
    };
  }

  /* =======================================================
     BACKEND SUPABASE (base de datos real en línea)
     ======================================================= */
  function crearBackendSupabase() {
    const sb = createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);

    const aUsuario = (u) => u && {
      id: u.id,
      correo: u.email,
      nombre: (u.user_metadata && u.user_metadata.nombre) || u.email.split('@')[0],
      telefono: (u.user_metadata && u.user_metadata.telefono) || ''
    };

    function traducir(error) {
      const m = (error && error.message) || '';
      if (/invalid login credentials/i.test(m)) return new Error('Correo o contraseña incorrectos.');
      if (/email not confirmed/i.test(m)) return new Error('Debes confirmar tu correo antes de iniciar sesión.');
      if (/already registered|already been registered/i.test(m)) return new Error('Ya existe una cuenta con ese correo.');
      if (/rate limit/i.test(m)) return new Error('Demasiados intentos. Espera unos minutos e inténtalo de nuevo.');
      if (/failed to fetch|network/i.test(m)) return new Error('No hay conexión con el servidor. Revisa tu internet.');
      return new Error('Ocurrió un problema con el servidor. Inténtalo nuevamente.');
    }

    const aPedido = (f) => ({
      codigo: f.codigo, items: f.items, total: Number(f.total), entrega: f.entrega,
      pago: f.pago, estado: f.estado, creado: f.creado
    });

    return {
      modo: 'supabase',
      async registrar({ nombre, telefono, correo, clave }) {
        const { data, error } = await sb.auth.signUp({
          email: correo.trim().toLowerCase(), password: clave,
          options: { data: { nombre: nombre.trim(), telefono } }
        });
        if (error) throw traducir(error);
        // Si el proyecto exige confirmar el correo, no habrá sesión todavía
        return { usuario: aUsuario(data.user), requiereConfirmacion: !data.session };
      },
      async iniciarSesion(correo, clave) {
        const { data, error } = await sb.auth.signInWithPassword({ email: correo.trim().toLowerCase(), password: clave });
        if (error) throw traducir(error);
        return aUsuario(data.user);
      },
      async cerrarSesion() {
        const { error } = await sb.auth.signOut();
        if (error) throw traducir(error);
      },
      async usuarioActual() {
        const { data } = await sb.auth.getSession();
        return aUsuario(data.session && data.session.user) || null;
      },
      onCambioSesion(cb) {
        const { data } = sb.auth.onAuthStateChange((_evento, sesion) => cb(aUsuario(sesion && sesion.user) || null));
        return () => data.subscription.unsubscribe();
      },
      async crearPedido({ items, total, entrega, pago }) {
        const { data, error } = await sb.from('pedidos')
          .insert({ codigo: nuevoCodigo(), items, total, entrega, pago, estado: 'pagado' })
          .select().single();
        if (error) throw traducir(error);
        return aPedido(data);
      },
      async listarPedidos() {
        const { data, error } = await sb.from('pedidos').select('*').order('creado', { ascending: false });
        if (error) throw traducir(error);
        return data.map(aPedido);
      },
      async enviarConsulta(datos) {
        const { error } = await sb.from('consultas').insert(datos);
        if (error) throw traducir(error);
      }
    };
  }

  const backend = usaSupabase ? crearBackendSupabase() : crearBackendLocal();
  return { ...backend, procesarPago };
})();

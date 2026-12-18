// Credenciales públicas de Supabase (clave "anon"). Se definen en .env (ver .env.example).
// Si están vacías, la app usa el modo local (localStorage).
window.MUCHIC_CONFIG = {
  SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL || '',
  SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY || ''
};

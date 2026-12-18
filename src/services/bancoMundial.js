// Consumo de una API REST pública (Banco Mundial) para mostrar indicadores de educación (ODS 4).
// Documentación: https://datahelpdesk.worldbank.org/knowledgebase/articles/889392
const BASE = 'https://api.worldbank.org/v2/country/PER/indicator';

export const INDICADORES = [
  { codigo: 'SE.SEC.ENRR', titulo: 'Matrícula escolar secundaria', unidad: '% bruto' },
  { codigo: 'SE.PRM.ENRR', titulo: 'Matrícula escolar primaria', unidad: '% bruto' },
  { codigo: 'SE.XPD.TOTL.GD.ZS', titulo: 'Gasto público en educación', unidad: '% del PIB' }
];

/** Devuelve { anio, valor } del dato más reciente disponible. Lanza Error con mensaje para el usuario. */
export async function obtenerIndicador(codigo, signal) {
  let respuesta;
  try {
    respuesta = await fetch(`${BASE}/${codigo}?format=json&mrnev=1`, { signal });
  } catch (e) {
    if (e.name === 'AbortError') throw e;
    throw new Error('No hay conexión con el servicio de datos. Revisa tu internet.');
  }
  if (!respuesta.ok) {
    throw new Error(
      respuesta.status === 429
        ? 'El servicio recibió demasiadas consultas. Inténtalo en unos minutos.'
        : `El servicio de datos respondió con un error (HTTP ${respuesta.status}).`
    );
  }
  const json = await respuesta.json();
  const fila = Array.isArray(json) && Array.isArray(json[1]) ? json[1][0] : null;
  if (!fila || fila.value == null) throw new Error('El servicio no tiene datos recientes para este indicador.');
  return { anio: fila.date, valor: Number(fila.value) };
}

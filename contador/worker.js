// Contador de sorteos de amigo secreto · Cloudflare Worker + D1
//
// Guarda SOLO dos totales por año: cuántos sorteos se hicieron y cuántos regalos suman
// (una persona = un regalo), más la fecha y hora del último sorteo.
// No guarda nombres, teléfonos, resultados, direcciones IP ni nada que identifique a nadie.
//
//   GET  /totales   → { "anio": 2026, "sorteos": 128, "regalos": 914, "actualizado": "2026-12-04T03:31:00.000Z" }
//   POST /sorteo    → cuerpo { "personas": 7 } · suma un sorteo y 7 regalos al año en curso
//
// Instalación paso a paso: contador/LEEME.md

// Solo la página del sorteo puede sumar (la lectura de los totales también se limita a ella).
const SITIO = 'https://adrian-c-sosa.github.io';
const MIN_PERSONAS = 3;
const MAX_PERSONAS = 100;

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': SITIO,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      Vary: 'Origin',
    };
    const responder = (cuerpo, status = 200, extra = {}) =>
      new Response(JSON.stringify(cuerpo), {
        status,
        headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors, ...extra },
      });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const { pathname } = new URL(request.url);
    const anio = new Date().getUTCFullYear();

    if (pathname === '/totales' && request.method === 'GET') {
      const fila = await env.DB.prepare('SELECT sorteos, regalos, actualizado FROM totales WHERE anio = ?')
        .bind(anio)
        .first();
      return responder(
        { anio, sorteos: fila?.sorteos ?? 0, regalos: fila?.regalos ?? 0, actualizado: fila?.actualizado ?? null },
        200,
        { 'Cache-Control': 'public, max-age=30' }
      );
    }

    if (pathname === '/sorteo' && request.method === 'POST') {
      // Los navegadores siempre mandan "Origin" en este pedido: así se rechazan otras páginas.
      if (request.headers.get('Origin') !== SITIO) return responder({ error: 'origen no permitido' }, 403);
      let personas;
      try {
        personas = Number(JSON.parse(await request.text()).personas);
      } catch {
        personas = NaN;
      }
      if (!Number.isInteger(personas) || personas < MIN_PERSONAS || personas > MAX_PERSONAS) {
        return responder({ error: 'cantidad de personas inválida' }, 400);
      }
      const ahora = new Date().toISOString();
      // Una sola instrucción: suma de forma atómica aunque lleguen dos sorteos a la vez.
      await env.DB.prepare(
        `INSERT INTO totales (anio, sorteos, regalos, actualizado) VALUES (?, 1, ?, ?)
         ON CONFLICT (anio) DO UPDATE SET
           sorteos = sorteos + 1,
           regalos = regalos + excluded.regalos,
           actualizado = excluded.actualizado`
      )
        .bind(anio, personas, ahora)
        .run();
      return responder({ ok: true });
    }

    return responder({ error: 'no encontrado' }, 404);
  },
};

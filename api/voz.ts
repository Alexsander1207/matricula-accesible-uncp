import { FRASES, textoLibre } from './_frases';

/**
 * Voz de la matrícula con Sol (ADR-25). Función del servidor en Vercel: recibe el id de una
 * frase fija del guion (`id`) o un texto corto de la interfaz (`t`, lo que el barrido lee en voz
 * alta: «Subir», «Bajar», nombres de botones), pide el audio a Sol con la clave que vive solo en la variable de entorno
 * SOL_API_KEY y lo devuelve como MP3. La respuesta queda en la caché de Vercel, así cada frase se
 * genera una sola vez. Si falta la clave o Sol falla, responde un error y la web usa la voz del
 * navegador.
 */
declare const process: { env: Record<string, string | undefined> };

const SOL_TTS = 'https://api.buildsol.ai/v1/text-to-speech';
const LIMITE_POR_MINUTO = 40;
const visitas = new Map<string, { inicio: number; cuenta: number }>();

function dentroDelLimite(ip: string, ahora = Date.now()): boolean {
  if (visitas.size > 2000) visitas.clear();
  const v = visitas.get(ip);
  if (!v || ahora - v.inicio > 60_000) {
    visitas.set(ip, { inicio: ahora, cuenta: 1 });
    return true;
  }
  v.cuenta += 1;
  return v.cuenta <= LIMITE_POR_MINUTO;
}

function error(status: number, mensaje: string, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify({ error: mensaje }), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });
}

export async function GET(request: Request): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const id = params.get('id') ?? '';
  const crudo = params.get('t');
  let texto: string;
  if (crudo !== null) {
    const limpio = textoLibre(crudo);
    if (!limpio) return error(404, 'Texto no permitido.');
    texto = limpio;
  } else {
    if (!Object.hasOwn(FRASES, id)) return error(404, 'Frase desconocida.');
    texto = FRASES[id]!;
  }
  if (request.headers.get('sec-fetch-site') === 'cross-site') return error(403, 'Solo desde la matrícula.');

  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0]?.trim() || 'anon';
  if (!dentroDelLimite(ip)) return error(429, 'Demasiadas solicitudes.', { 'Retry-After': '60' });

  const clave = process.env.SOL_API_KEY;
  if (!clave) return error(503, 'La voz no está configurada.');

  const cuerpo: Record<string, unknown> = { text: texto, speed: 1.0, output_format: 'mp3' };
  const voz = process.env.SOL_VOICE_ID;
  if (voz) cuerpo.voice_id = voz;

  // Sol responde 429 si recibe varias frases a la vez: se reintenta dos veces con una pausa corta.
  let sol: Response | undefined;
  for (let intento = 0; intento < 3; intento++) {
    try {
      sol = await fetch(SOL_TTS, {
        method: 'POST',
        headers: { Authorization: `Bearer ${clave}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(cuerpo),
        signal: AbortSignal.timeout(15_000),
      });
    } catch {
      return error(502, 'La voz no respondió.');
    }
    if (sol.status !== 429 || intento === 2) break;
    const espera = Math.min(3, Number(sol.headers.get('retry-after')) || 1) * 1000;
    await new Promise((r) => setTimeout(r, espera * (intento + 1)));
  }
  if (!sol) return error(502, 'La voz no respondió.');

  const tipo = sol.headers.get('content-type') ?? '';
  if (!sol.ok || !tipo.startsWith('audio/') || !sol.body) {
    console.warn('Sol TTS', sol.status, sol.headers.get('x-request-id') ?? '');
    return error(502, 'La voz no respondió.');
  }
  return new Response(sol.body, {
    headers: {
      'Content-Type': tipo,
      'Cache-Control': 'public, max-age=86400, s-maxage=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

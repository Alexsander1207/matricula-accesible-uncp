import { afterEach, describe, expect, it, vi } from 'vitest';
import { FRASES } from '../../../../../api/_frases';
import { GET } from '../../../../../api/voz';
import { GUION } from '../../ui/a11y/onboarding/guion';

const env = (globalThis as unknown as { process: { env: Record<string, string | undefined> } }).process.env;
let ip = 0;
const pedir = (id: string, headers: Record<string, string> = {}) =>
  GET(new Request(`https://matricula.test/api/voz?id=${id}`, { headers: { 'x-forwarded-for': `10.0.0.${++ip}`, ...headers } }));

afterEach(() => {
  vi.unstubAllGlobals();
  delete env.SOL_API_KEY;
  delete env.SOL_VOICE_ID;
});

describe('función /api/voz (voz de Sol en el servidor)', () => {
  it('acepta exactamente las frases del guion', () => {
    expect(FRASES).toEqual(GUION);
  });

  it('rechaza textos que no son del guion, sin llamar a Sol', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    env.SOL_API_KEY = 'clave-de-prueba';
    expect((await pedir('cualquier-cosa')).status).toBe(404);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('sin clave responde 503 para que la web use la voz del navegador', async () => {
    expect((await pedir('inicio-hola')).status).toBe(503);
  });

  it('rechaza llamadas desde otros sitios', async () => {
    env.SOL_API_KEY = 'clave-de-prueba';
    expect((await pedir('inicio-hola', { 'sec-fetch-site': 'cross-site' })).status).toBe(403);
  });

  it('pide el audio a Sol con la clave del servidor y devuelve MP3 cacheable', async () => {
    env.SOL_API_KEY = 'clave-de-prueba';
    env.SOL_VOICE_ID = 'voz-1';
    const audio = new Uint8Array([0x49, 0x44, 0x33, 1, 2, 3]);
    const fetchMock = vi.fn(async () => new Response(audio, { headers: { 'Content-Type': 'audio/mpeg' } }));
    vi.stubGlobal('fetch', fetchMock);

    const res = await pedir('inicio-hola');
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toBe('audio/mpeg');
    expect(res.headers.get('cache-control')).toContain('s-maxage');
    expect(new Uint8Array(await res.arrayBuffer())).toEqual(audio);

    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.buildsol.ai/v1/text-to-speech');
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer clave-de-prueba');
    expect(JSON.parse(init.body as string)).toEqual({ text: GUION['inicio-hola'], speed: 1, output_format: 'mp3', voice_id: 'voz-1' });
  });

  it('si Sol responde error, devuelve 502 sin filtrar detalles', async () => {
    env.SOL_API_KEY = 'clave-de-prueba';
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ error: { code: 'x', message: 'saldo' } }), { status: 402, headers: { 'Content-Type': 'application/json' } })));
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const res = await pedir('inicio-hola');
    expect(res.status).toBe(502);
    expect(await res.text()).not.toContain('saldo');
  });

  it('si Sol está ocupado (429), espera y reintenta', async () => {
    env.SOL_API_KEY = 'clave-de-prueba';
    let n = 0;
    const fetchMock = vi.fn(async () => (++n === 1
      ? new Response('', { status: 429, headers: { 'Retry-After': '1' } })
      : new Response(new Uint8Array([1, 2]), { headers: { 'Content-Type': 'audio/mpeg' } })));
    vi.stubGlobal('fetch', fetchMock);
    const res = await pedir('elegir-opciones');
    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('lee textos cortos de la interfaz (lo que dice el barrido) y rechaza textos largos o raros', async () => {
    env.SOL_API_KEY = 'clave-de-prueba';
    const fetchMock = vi.fn(async () => new Response(new Uint8Array([1]), { headers: { 'Content-Type': 'audio/mpeg' } }));
    vi.stubGlobal('fetch', fetchMock);
    const libre = (t: string) => GET(new Request(`https://matricula.test/api/voz?t=${encodeURIComponent(t)}`, { headers: { 'x-forwarded-for': `10.1.0.${++ip}` } }));
    expect((await libre('Salir del modo barrido')).status).toBe(200);
    expect(JSON.parse((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].body as string).text).toBe('Salir del modo barrido');
    expect((await libre('x'.repeat(81))).status).toBe(404);
    expect((await libre('<script>')).status).toBe(404);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('limita las solicitudes por persona', async () => {
    env.SOL_API_KEY = 'clave-de-prueba';
    vi.stubGlobal('fetch', vi.fn(async () => new Response(new Uint8Array([1]), { headers: { 'Content-Type': 'audio/mpeg' } })));
    const headers = { 'x-forwarded-for': '10.9.9.9' };
    const estados: number[] = [];
    for (let i = 0; i < 41; i++) {
      estados.push((await GET(new Request('https://matricula.test/api/voz?id=asi-volver', { headers }))).status);
    }
    expect(estados.slice(0, 40).every((s) => s === 200)).toBe(true);
    expect(estados[40]).toBe(429);
  });
});

import { afterEach, describe, expect, it, vi } from 'vitest';
import type { TtsPort } from '../../application/ports';
import { ClipGuideVoice, splitFree } from './ClipGuideVoice';

/** Voz del navegador de prueba: registra qué suena y deja terminar cada frase a mano. */
function fakeBrowser() {
  const log: string[] = [];
  const ends: (() => void)[] = [];
  let speaking = 0;
  let maxAtOnce = 0;
  const tts: TtsPort = {
    available: () => true,
    speak: (t) => void tts.say(t),
    say: (t) => {
      log.push(t);
      speaking++;
      maxAtOnce = Math.max(maxAtOnce, speaking);
      return new Promise<void>((r) => ends.push(() => { speaking--; r(); }));
    },
    stop: () => {
      log.push('<stop>');
      while (ends.length) ends.shift()!();
    },
  };
  return { tts, log, ends, maxAtOnce: () => maxAtOnce };
}

const flush = () => new Promise((r) => setTimeout(r, 0));

describe('canal único de voz', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('una frase libre no pisa a la guía: espera y suena después', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('{"clips":[]}')));
    const b = fakeBrowser();
    const voice = new ClipGuideVoice(b.tts, '/voz/', null);
    const guide = voice.say('inicio-hola', 'Hola');
    await flush();
    expect(b.log).toEqual(['<stop>', 'Hola']);
    voice.free.speak('Grupo ingreso');
    voice.free.speak('Botón Ingresar');
    await flush();
    expect(b.log).toEqual(['<stop>', 'Hola']);
    b.ends.shift()!();
    await guide;
    await flush();
    // Solo la última frase libre, y recién al terminar la guía.
    expect(b.log.filter((x) => x !== '<stop>')).toEqual(['Hola', 'Botón Ingresar']);
    expect(b.maxAtOnce()).toBe(1);
  });

  it('con Sol, las frases libres (lo que lee el barrido) también suenan con Sol, no con el navegador', async () => {
    const urls: string[] = [];
    vi.stubGlobal('fetch', vi.fn(async (u: string) => {
      urls.push(u);
      return u.endsWith('manifest.json') ? new Response('{"clips":[]}') : new Response(new Blob([new Uint8Array([1])]), { headers: { 'Content-Type': 'audio/mpeg' } });
    }));
    vi.stubGlobal('URL', Object.assign(Object.create(URL), { createObjectURL: () => 'blob:x' }));
    const played: string[] = [];
    vi.stubGlobal('Audio', class {
      private handlers: Record<string, () => void> = {};
      constructor(public src: string) {}
      addEventListener(e: string, h: () => void) { this.handlers[e] = h; }
      play() { played.push(this.src); queueMicrotask(() => { this.handlers.playing?.(); this.handlers.ended?.(); }); return Promise.resolve(); }
      pause() {}
    });
    const b = fakeBrowser();
    const voice = new ClipGuideVoice(b.tts, '/voz/', '/api/voz');
    await voice.free.say('Bajar');
    expect(urls.some((u) => u.includes('t=Bajar'))).toBe(true);
    expect(played).toEqual(['blob:x']);
    expect(b.log.filter((x) => x !== '<stop>')).toEqual([]);
  });

  it('parte los textos largos en trozos de hasta 80 caracteres sin perder palabras', () => {
    const long = 'Mueve la cabeza para llevar el puntero y quédate quieto sobre un botón para pulsarlo. «Pausar» y «Centrar» quedan abajo a la derecha, junto a Subir y Bajar, para que los uses cuando quieras.';
    const parts = splitFree(long);
    expect(parts.length).toBeGreaterThan(1);
    for (const p of parts) expect(p.length).toBeLessThanOrEqual(80);
    expect(parts.join(' ')).toBe(long);
    expect(splitFree('Bajar')).toEqual(['Bajar']);
    expect(splitFree('  ')).toEqual([]);
  });

  it('una frase libre larga suena entera con Sol, en trozos y en orden', async () => {
    const urls: string[] = [];
    vi.stubGlobal('fetch', vi.fn(async (u: string) => {
      urls.push(u);
      return u.endsWith('manifest.json') ? new Response('{"clips":[]}') : new Response(new Blob([new Uint8Array([1])]), { headers: { 'Content-Type': 'audio/mpeg' } });
    }));
    let n = 0;
    vi.stubGlobal('URL', Object.assign(Object.create(URL), { createObjectURL: () => `blob:${n++}` }));
    const played: string[] = [];
    vi.stubGlobal('Audio', class {
      private handlers: Record<string, () => void> = {};
      constructor(public src: string) {}
      addEventListener(e: string, h: () => void) { this.handlers[e] = h; }
      play() { played.push(this.src); queueMicrotask(() => { this.handlers.playing?.(); this.handlers.ended?.(); }); return Promise.resolve(); }
      pause() {}
    });
    const b = fakeBrowser();
    const voice = new ClipGuideVoice(b.tts, '/voz/', '/api/voz');
    const text = 'Mueve la cabeza para llevar el puntero y quédate quieto sobre un botón para pulsarlo.';
    await voice.free.say(text);
    const asked = urls.filter((u) => u.includes('t=')).map((u) => decodeURIComponent(/[?&]t=([^&]*)/.exec(u)?.[1] ?? ''));
    expect(asked.join(' ')).toBe(text);
    expect(asked.every((t) => t.length <= 80)).toBe(true);
    expect(played.length).toBe(asked.length);
    expect(b.log.filter((x) => x !== '<stop>')).toEqual([]);
  });

  it('una frase nueva de la guía corta la anterior', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('{"clips":[]}')));
    const b = fakeBrowser();
    const voice = new ClipGuideVoice(b.tts, '/voz/', null);
    void voice.say('asi-luz', 'Uno');
    await flush();
    void voice.say('asi-volver', 'Dos');
    await flush();
    expect(b.log).toEqual(['<stop>', 'Uno', '<stop>', 'Dos']);
    expect(b.maxAtOnce()).toBe(1);
  });

  it('el stop del barrido no calla a la guía', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('{"clips":[]}')));
    const b = fakeBrowser();
    const voice = new ClipGuideVoice(b.tts, '/voz/', null);
    void voice.say('practica-bien', 'Muy bien');
    await flush();
    voice.free.stop();
    expect(b.log).toEqual(['<stop>', 'Muy bien']);
  });

  it('pide las frases de Sol de una en una y un «ocupado» no apaga Sol', async () => {
    let activos = 0;
    let max = 0;
    let llamadas = 0;
    vi.stubGlobal('URL', Object.assign(URL, { createObjectURL: () => 'blob:x' }));
    vi.stubGlobal('fetch', vi.fn(async (u: string) => {
      if (u.endsWith('manifest.json')) return new Response('{"clips":[]}');
      activos++;
      max = Math.max(max, activos);
      await flush();
      activos--;
      // La primera respuesta es «Sol ocupado»; las demás traen audio.
      return ++llamadas === 1
        ? new Response('', { status: 502 })
        : new Response(new Uint8Array([1]), { headers: { 'Content-Type': 'audio/mpeg' } });
    }));
    const voice = new ClipGuideVoice(fakeBrowser().tts, '/voz/', '/api/voz');
    voice.preload(['inicio-hola', 'elegir-opciones', 'opcion-sin-manos']);
    for (let i = 0; i < 20; i++) await flush();
    expect(max).toBe(1);
    expect(llamadas).toBe(3);
    // La frase que falló se vuelve a pedir y ahora llega.
    voice.preload(['inicio-hola']);
    for (let i = 0; i < 10; i++) await flush();
    expect(llamadas).toBe(4);
  });

  it('callar la guía la termina aunque el navegador no avise', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('{"clips":[]}')));
    const silent: TtsPort = { available: () => true, speak: () => undefined, say: () => new Promise(() => undefined), stop: () => undefined };
    const voice = new ClipGuideVoice(silent, '/voz/', null);
    const guide = voice.say('elegir-opciones', 'Presentación larga');
    await flush();
    voice.stop();
    await expect(guide).resolves.toBeUndefined();
  });
});

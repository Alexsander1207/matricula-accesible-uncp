import { afterEach, describe, expect, it, vi } from 'vitest';
import type { TtsPort } from '../../application/ports';
import { ClipGuideVoice } from './ClipGuideVoice';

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
    expect(b.log).toEqual(['<stop>', 'Hola', 'Botón Ingresar']);
    expect(b.maxAtOnce()).toBe(1);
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
});

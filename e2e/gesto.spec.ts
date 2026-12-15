import { expect, test } from '@playwright/test';
import { auditar, ingresar } from './ayuda';

/**
 * Entradas sin manos: pulsador por gesto de cámara (ADR-22), puntero con la cabeza (ADR-24) y guía hablada (ADR-23). Chromium usa una cámara falsa (un patrón sin cara):
 * sirve para probar que el modelo carga, que el permiso funciona y que sin rostro la app lo
 * dice y no dispara nada. El gesto real se prueba a mano con una persona frente a la cámara.
 */
test.use({
  permissions: ['camera'],
  launchOptions: { args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] },
});

const AJUSTES = 'uncp-matricula:v1:settings';

test.describe('[ADR-22] control con un gesto', () => {
  test('Ajustes ya no ofrece el gesto: salió del Release (pospuesto)', async ({ page }) => {
    await ingresar(page);
    await page.getByRole('button', { name: 'Ajustes de accesibilidad' }).click();
    await expect(page.getByRole('switch', { name: 'Mover el puntero con la cabeza' })).toBeVisible();
    await expect(page.getByRole('switch', { name: 'Elegir con un gesto de la cara' })).toHaveCount(0);
  });

  test('una pulsación externa enciende el barrido y luego elige, igual que Espacio', async ({ page }) => {
    test.setTimeout(90_000);
    await page.goto('/ingreso?presentador=1');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const pulsar = () => page.evaluate(() => window.dispatchEvent(new CustomEvent('scan:switch')));
    await pulsar();
    await expect(page.getByText('Barrido activo')).toBeVisible();
    // Solo con pulsaciones externas (lo que envía el gesto): llegar a «Ingreso rápido» y elegirlo.
    type Caja = { x: number; y: number; width: number; height: number } | null;
    const rodea = (c: Caja, el: Caja) => !!c && !!el && c.x <= el.x + 1 && c.y <= el.y + 1 &&
      c.x + c.width >= el.x + el.width - 1 && c.y + c.height >= el.y + el.height - 1;
    const objetivo = page.getByRole('button', { name: 'Ingreso rápido' });
    const grupo = page.locator('.scan-group-box');
    const elemento = page.locator('.scan-item-box');
    const limite = Date.now() + 60_000;
    let elegido = false;
    while (!elegido && Date.now() < limite) {
      const blanco = await objetivo.boundingBox();
      const cajaElemento = (await elemento.isVisible()) ? await elemento.boundingBox() : null;
      const cajaGrupo = (await grupo.isVisible()) ? await grupo.boundingBox() : null;
      if (rodea(cajaElemento, blanco)) {
        await pulsar();
        elegido = true;
      } else if (!cajaElemento && rodea(cajaGrupo, blanco)) {
        await pulsar();
        await page.waitForTimeout(400);
      } else {
        await page.waitForTimeout(100);
      }
    }
    await expect(page.getByRole('heading', { level: 1, name: /Hola,/ })).toBeVisible();
  });

  test('con la cámara sin una cara, carga el modelo, avisa y no dispara (axe)', async ({ page }, info) => {
    await page.addInitScript((key) => {
      localStorage.setItem(key, JSON.stringify({
        schemaVersion: 1, theme: 'claro', font: '100', reduceMotion: false, scanEnabled: false, scanInterval: 2,
        gestureEnabled: true,
        // Red mínima válida (abrir la boca): en reposo da 0,02, lejos del umbral de 0,8.
        gestureProfile: {
          movement: 'abrir la boca',
          model: {
            baseline: Array(55).fill(0), keep: [25], scale: [0.1],
            hidden: Array.from({ length: 8 }, () => [1]), hiddenBias: Array(8).fill(0), out: Array(8).fill(1), outBias: -4,
          },
        },
      }));
    }, AJUSTES);
    await ingresar(page);
    const tarjeta = page.getByRole('complementary', { name: 'Control con un gesto (cámara)' });
    // La cámara falsa de Chromium en CI no siempre entrega cuadros al modelo, así que aquí se
    // acepta «ajustando», «lista» o «sin cara». Lo que sí se exige: el modelo carga y nada se dispara solo.
    await expect(tarjeta.getByRole('status')).toHaveText(/No veo tu cara|Quédate en reposo|Gesto corto/, { timeout: 30_000 });
    await page.waitForTimeout(3000);
    await expect(page.getByText('Barrido activo')).toBeHidden();
    await auditar(page, info, 'gesto-activo');
  });
});

test.describe('[ADR-24] puntero con la cabeza', () => {
  test('Ajustes ofrece el puntero y su calibración explica la cámara (axe)', async ({ page }, info) => {
    await ingresar(page);
    await page.getByRole('button', { name: 'Ajustes de accesibilidad' }).click();
    const puntero = page.getByRole('switch', { name: 'Mover el puntero con la cabeza' });
    await expect(puntero).toHaveAttribute('aria-checked', 'false');
    await expect(page.getByRole('radio', { name: 'Normal' })).toBeChecked();
    await puntero.click();
    const calibrar = page.getByRole('dialog', { name: 'Calibrar el puntero' });
    await expect(calibrar).toBeVisible();
    await expect(calibrar.getByText(/se procesa en este equipo/)).toBeVisible();
    await auditar(page, info, 'calibracion-puntero');
    await calibrar.getByRole('button', { name: 'Cancelar' }).click();
    await expect(calibrar).toBeHidden();
    await expect(puntero).toHaveAttribute('aria-checked', 'false');
  });

  test('con el puntero encendido y sin una cara, avisa y el barrido queda en pausa (axe)', async ({ page }, info) => {
    await page.addInitScript((key) => {
      localStorage.setItem(key, JSON.stringify({
        schemaVersion: 1, theme: 'claro', font: '100', reduceMotion: false, scanEnabled: true, scanInterval: 2,
        pointerEnabled: true, pointerProfile: { neutral: { x: 0.5, y: 0.5 } }, pointerGain: 'media',
      }));
    }, AJUSTES);
    await ingresar(page);
    const tarjeta = page.getByRole('complementary', { name: 'Puntero con la cabeza (cámara)' });
    await expect(tarjeta.getByRole('status')).toHaveText(/No veo tu cara|Puntero listo/, { timeout: 30_000 });
    await expect(page.getByText('Barrido activo')).toBeHidden();
    // Controles sin manos: «Pausar» se vuelve «Seguir» y «Centrar» queda inactivo en pausa.
    const controles = page.getByRole('group', { name: 'Controles del puntero' });
    await expect(controles.getByRole('button', { name: 'Centrar' })).toBeVisible();
    await auditar(page, info, 'puntero-activo');
    await controles.getByRole('button', { name: 'Pausar' }).click();
    await expect(controles.getByRole('button', { name: 'Seguir' })).toBeVisible();
    await expect(controles.getByRole('button', { name: 'Centrar' })).toHaveAttribute('aria-disabled', 'true');
    await controles.getByRole('button', { name: 'Seguir' }).click();
    await tarjeta.getByRole('button', { name: 'Apagar puntero' }).click();
    await expect(tarjeta).toBeHidden();
  });
});

test.describe('[ADR-23] guía hablada', () => {
  test('Ajustes ofrece la guía hablada, apagada por defecto y con aviso para lectores de pantalla', async ({ page }) => {
    await ingresar(page);
    await page.getByRole('button', { name: 'Ajustes de accesibilidad' }).click();
    const voz = page.getByRole('switch', { name: 'Leer en voz alta lo resaltado' });
    await expect(voz).toHaveAttribute('aria-checked', 'false');
    await expect(page.getByText(/Si usas un lector de pantalla|no tiene voces disponibles/)).toBeVisible();
  });
});

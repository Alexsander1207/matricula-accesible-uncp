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
  test('Ajustes ofrece el gesto y la calibración explica la cámara (axe)', async ({ page }, info) => {
    await ingresar(page);
    await page.getByRole('button', { name: 'Ajustes de accesibilidad' }).click();
    const gesto = page.getByRole('switch', { name: 'Elegir con un gesto de la cara' });
    await expect(gesto).toHaveAttribute('aria-checked', 'false');
    await expect(page.getByText('Todavía no hay un gesto calibrado.')).toBeVisible();
    // Sin gesto calibrado, encender el interruptor abre la calibración.
    await gesto.click();
    const calibrar = page.getByRole('dialog', { name: 'Calibrar tu gesto' });
    await expect(calibrar).toBeVisible();
    await expect(calibrar.getByText(/se procesa en este equipo/)).toBeVisible();
    await auditar(page, info, 'calibracion');
    await calibrar.getByRole('button', { name: 'Cancelar' }).click();
    await expect(calibrar).toBeHidden();
    await expect(gesto).toHaveAttribute('aria-checked', 'false');
  });

  test('una pulsación externa enciende el barrido y luego elige, igual que Espacio', async ({ page }) => {
    await ingresar(page);
    const pulsar = () => page.evaluate(() => window.dispatchEvent(new CustomEvent('scan:switch')));
    await pulsar();
    await expect(page.getByText('Barrido activo')).toBeVisible();
    await page.waitForTimeout(1100); // reposo tras activar
    await pulsar();
    // La segunda pulsación entra al grupo resaltado: aparece el marco del elemento.
    await expect(page.locator('.scan-item-box')).toBeVisible();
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
    await auditar(page, info, 'puntero-activo');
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

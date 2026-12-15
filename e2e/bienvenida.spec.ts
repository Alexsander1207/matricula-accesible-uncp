import { expect, test } from '@playwright/test';
import { auditar, ingresar } from './ayuda';

/** ADR-25: bienvenida de la primera visita y desplazamiento sin manos. */
test.describe('primera visita', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('pregunta cómo usar la matrícula, pasa axe y no vuelve a salir', async ({ page }, testInfo) => {
    await page.goto('/ingreso');
    const dialogo = page.getByRole('dialog', { name: '¿Cómo quieres usar la matrícula?' });
    await expect(dialogo).toBeVisible();
    await expect(dialogo.getByRole('button', { name: /Sin manos, con la cámara/ })).toBeVisible();
    await auditar(page, testInfo, 'bienvenida');
    await dialogo.getByRole('button', { name: /Con teclado, ratón/ }).click();
    await expect(dialogo).toBeHidden();
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('dialog', { name: '¿Cómo quieres usar la matrícula?' })).toHaveCount(0);
    // Se puede volver a abrir desde el ingreso.
    await page.getByRole('button', { name: 'Elegir cómo usar la matrícula' }).click();
    await expect(page.getByRole('dialog', { name: '¿Cómo quieres usar la matrícula?' })).toBeVisible();
  });

  test('«sin manos» abre la calibración del gesto', async ({ page }) => {
    await page.goto('/ingreso');
    await page.getByRole('button', { name: /Sin manos, con la cámara/ }).click();
    await expect(page.getByRole('dialog', { name: /gesto/i })).toBeVisible();
  });

  test('«pulsador» enciende el barrido y los botones de desplazamiento', async ({ page }) => {
    await page.goto('/ingreso');
    await page.getByRole('button', { name: /Con un pulsador/ }).click();
    await expect(page.getByRole('button', { name: 'Salir del modo barrido' })).toBeVisible();
    await expect(page.getByRole('group', { name: 'Desplazar la página' })).toBeVisible();
  });
});

test('Subir y Bajar mueven la página y avisan en los extremos', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1280, height: 600 });
  await ingresar(page);
  await page.goto('/cursos');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  // Enciende el barrido como lo haría un pulsador: 3 Espacios y «Sí, activar».
  for (let i = 0; i < 3; i++) await page.keyboard.press('Space');
  await page.getByRole('button', { name: 'Sí, activar' }).click();
  const grupo = page.getByRole('group', { name: 'Desplazar la página' });
  await expect(grupo).toBeVisible();
  const bajar = grupo.getByRole('button', { name: 'Bajar' });
  const subir = grupo.getByRole('button', { name: 'Subir' });
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(subir).toHaveAttribute('aria-disabled', 'true');
  await bajar.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100);
  await expect(subir).not.toHaveAttribute('aria-disabled', 'true');
  await subir.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await auditar(page, testInfo, 'desplazamiento');
});

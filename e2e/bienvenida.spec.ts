import { expect, test } from '@playwright/test';
import { auditar, ingresar } from './ayuda';

/** ADR-25: bienvenida de la primera visita y desplazamiento sin manos. */
test.describe('primera visita', () => {
  test.use({ storageState: { cookies: [], origins: [] } });
  // El Chrome de CI no tiene voces y termina cada frase al instante; aquí se simula una voz
  // que tarda (como en un equipo real) para comprobar que las opciones esperan a la presentación.
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      if ('speechSynthesis' in window) window.speechSynthesis.speak = () => {};
    });
  });

  test('abre con una pantalla de inicio, lee las opciones y no vuelve a salir', async ({ page }, testInfo) => {
    await page.goto('/ingreso');
    const inicio = page.getByRole('dialog', { name: 'Te damos la bienvenida a tu matrícula' });
    await expect(inicio).toBeVisible();
    await auditar(page, testInfo, 'bienvenida-inicio');
    // Cualquier tecla empieza (también un toque o el pulsador).
    await page.keyboard.press('Enter');
    const dialogo = page.getByRole('dialog', { name: '¿Cómo quieres usar la matrícula?' });
    await expect(dialogo).toBeVisible();
    // Mientras la voz se presenta no hay opción resaltada; una tecla salta la presentación.
    await expect(dialogo.locator('[data-resaltado]')).toHaveCount(0);
    await page.keyboard.press('x');
    // La primera opción queda resaltada y con el foco mientras la voz la lee.
    const sinManos = dialogo.getByRole('button', { name: /Sin manos, con la cámara/ });
    await expect(sinManos).toHaveAttribute('data-resaltado', '');
    await expect(sinManos).toBeFocused();
    await auditar(page, testInfo, 'bienvenida');
    await dialogo.getByRole('button', { name: /Con teclado, ratón/ }).click();
    await expect(dialogo).toBeHidden();
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    // Se puede volver a abrir desde el ingreso, directo en las opciones.
    await page.getByRole('button', { name: 'Elegir cómo usar la matrícula' }).click();
    await expect(page.getByRole('dialog', { name: '¿Cómo quieres usar la matrícula?' })).toBeVisible();
  });

  test('cualquier tecla elige la opción resaltada: «sin manos» abre la calibración', async ({ page }) => {
    await page.goto('/ingreso');
    await page.keyboard.press('Enter');
    await page.keyboard.press('x'); // salta la presentación
    await expect(page.getByRole('button', { name: /Sin manos, con la cámara/ })).toHaveAttribute('data-resaltado', '');
    await page.keyboard.press('x');
    await expect(page.getByRole('dialog', { name: /gesto/i })).toBeVisible();
  });

  test('«pulsador» enciende el barrido, practica con «Entendido» y deja Subir y Bajar', async ({ page }, testInfo) => {
    await page.goto('/ingreso');
    await page.keyboard.press('Enter');
    await page.getByRole('button', { name: /Con un pulsador/ }).click();
    const practica = page.getByRole('dialog', { name: 'Así se usa' });
    await expect(practica).toBeVisible();
    await expect(page.getByRole('button', { name: 'Salir del modo barrido' })).toBeVisible();
    await auditar(page, testInfo, 'bienvenida-practica');
    await practica.getByRole('button', { name: 'Entendido' }).click();
    await expect(practica).toBeHidden();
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

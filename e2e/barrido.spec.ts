import { expect, test, type Locator, type Page } from '@playwright/test';

type Caja = { x: number; y: number; width: number; height: number };
const rodea = (caja: Caja | null, el: Caja | null) =>
  !!caja && !!el && caja.x <= el.x + 1 && caja.y <= el.y + 1 &&
  caja.x + caja.width >= el.x + el.width - 1 && caja.y + caja.height >= el.y + el.height - 1;

/**
 * Elige un control usando solo Espacio, como un pulsador (RF-BAR-01, 11, 13):
 * espera a que el resaltado llegue a su grupo, entra, espera al elemento y lo activa.
 */
async function elegirConBarrido(page: Page, objetivo: Locator) {
  const grupo = page.locator('.scan-group-box');
  const elemento = page.locator('.scan-item-box');
  const limite = Date.now() + 60_000;
  while (Date.now() < limite) {
    const blanco = await objetivo.boundingBox();
    const cajaElemento = (await elemento.isVisible()) ? await elemento.boundingBox() : null;
    if (rodea(cajaElemento, blanco)) {
      await page.keyboard.press('Space');
      return;
    }
    const cajaGrupo = (await grupo.isVisible()) ? await grupo.boundingBox() : null;
    if (!cajaElemento && rodea(cajaGrupo, blanco)) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(400); // antirrebote (RF-BAR-26)
      continue;
    }
    await page.waitForTimeout(100);
  }
  throw new Error('El barrido no llegó al control en 60 s');
}

test('modo barrido: activar con 3 Espacios, ingresar solo con Espacio y salir con Esc', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/ingreso?presentador=1');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  // RF-BAR-03: tres pulsaciones seguidas de Espacio piden activar el barrido.
  for (let i = 0; i < 3; i++) await page.keyboard.press('Space');
  await expect(page.getByRole('heading', { name: '¿Activar modo barrido?' })).toBeVisible();
  await page.getByRole('button', { name: 'Sí, activar' }).click();

  // RF-BAR-16: indicador visible y botón para salir.
  await expect(page.getByText('Barrido activo')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Salir del modo barrido' })).toBeVisible();

  // RF-DEM-04 con barrido: el ingreso se completa solo con Espacio.
  await elegirConBarrido(page, page.getByRole('button', { name: 'Ingreso rápido' }));
  await expect(page.getByRole('heading', { level: 1, name: /Hola,/ })).toBeVisible();

  // RF-BAR-25: en la nueva vista el barrido sigue activo y vuelve a empezar.
  await expect(page.getByText(/Barrido (activo|en espera|en pausa)/)).toBeVisible();

  // RF-BAR-05 sin trampas: Esc apaga el barrido y el ajuste lo refleja.
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Salir del modo barrido' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Ajustes de accesibilidad' }).click();
  await expect(page.getByRole('switch', { name: /barrido/i })).toHaveAttribute('aria-checked', 'false');
});

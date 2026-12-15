import { expect, test } from '@playwright/test';
import { ingresar } from './ayuda';

/** Pasos del guion de la demo (07-release-1-demo §7) que no cubre flujo.spec.ts. */

test('aviso de datos ficticios en toda pantalla (RF-DEM-02)', async ({ page }) => {
  await page.goto('/ingreso');
  await expect(page.getByText('Demostración con datos ficticios')).toBeVisible();
  await ingresar(page);
  for (const ruta of ['/inicio', '/cursos', '/mi-plan']) {
    await page.goto(ruta);
    await expect(page.getByText('Demostración con datos ficticios')).toBeVisible();
  }
});

test('ajustes en vivo: letra, contraste y movimiento (RF-AJU-02, 03, 05)', async ({ page }) => {
  await ingresar(page);
  await page.getByRole('button', { name: 'Ajustes de accesibilidad' }).click();
  const html = page.locator('html');
  await page.getByText('150 %').click();
  await expect(html).toHaveAttribute('data-font', '150');
  await page.getByText('Alto contraste', { exact: true }).click();
  await expect(html).toHaveAttribute('data-theme', 'alto-contraste');
  await page.getByRole('switch', { name: 'Reducir animaciones' }).click();
  await expect(html).toHaveAttribute('data-motion', 'reduced');
  // Se guardan en este equipo: siguen tras recargar.
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'alto-contraste');
  await expect(html).toHaveAttribute('data-font', '150');
});

test('reserva acelerada: aviso, mantener y vencimiento (RF-MAT-08…10, RF-DEM-06)', async ({ page }) => {
  test.setTimeout(200_000);
  await ingresar(page);
  await page.goto('/cursos/IS-605');
  await page.getByRole('button', { name: /Elegir sección A/ }).click();
  await expect(page.getByRole('timer').first()).toBeVisible();

  // Sin actividad, el aviso sale cuando quedan 60 s (a los 30 s de 90).
  const aviso = page.getByRole('heading', { name: 'Tu reserva está por vencer' });
  await expect(aviso).toBeVisible({ timeout: 45_000 });
  await expect(page.getByRole('button', { name: 'Mantener mi reserva' })).toBeFocused();
  await page.getByRole('button', { name: 'Mantener mi reserva' }).click();
  await expect(aviso).toBeHidden();

  // Si nadie responde al aviso, la reserva vence y el plan se vacía.
  await expect(aviso).toBeVisible({ timeout: 45_000 });
  await expect(page.getByRole('heading', { level: 1, name: 'Mi plan de matrícula' })).toBeVisible({ timeout: 75_000 });
  await expect(page.getByText(/Tu reserva venció/)).toBeAttached();
  await expect(page.getByRole('timer')).toHaveCount(0);
});

test('restablecer datos de la demostración (RF-DEM-05)', async ({ page }) => {
  await ingresar(page);
  await page.goto('/cursos/IS-605');
  await page.getByRole('button', { name: /Elegir sección A/ }).click();
  await expect(page.getByText('En tu plan', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Ajustes de accesibilidad' }).click();
  await page.getByRole('button', { name: 'Restablecer datos de la demostración' }).click();
  await page.getByRole('button', { name: 'Sí, restablecer' }).click();
  await expect(page).toHaveURL(/\/ingreso$/);

  // El modo presentador sigue activo y el plan quedó vacío.
  await page.getByRole('button', { name: 'Ingreso rápido' }).click();
  await page.goto('/mi-plan');
  await expect(page.getByRole('heading', { level: 2, name: 'Interacción Humano-Computador' })).toHaveCount(0);
  await expect(page.getByRole('timer')).toHaveCount(0);
});

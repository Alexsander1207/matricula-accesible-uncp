import { expect, test } from '@playwright/test';
import { auditar, ingresar } from './ayuda';

test.describe('axe WCAG 2.2 AA en cada vista', () => {
  test('ingreso', async ({ page }, info) => {
    await page.goto('/ingreso');
    await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
    await auditar(page, info, 'ingreso');
  });

  test('vistas con sesión', async ({ page }, info) => {
    await ingresar(page);
    await auditar(page, info, 'inicio');

    await page.goto('/cursos');
    await expect(page.getByRole('heading', { level: 1, name: 'Elige tus cursos' })).toBeVisible();
    await auditar(page, info, 'cursos');

    await page.goto('/cursos/IS-601');
    await page.getByRole('button', { name: 'Elegir sección A' }).click();
    await page.goto('/cursos/IS-603');
    await expect(page.getByText(/Se cruza con/)).toBeVisible();
    await auditar(page, info, 'detalle-con-cruce');

    await page.goto('/mi-plan');
    await auditar(page, info, 'mi-plan');

    await page.goto('/revision');
    await auditar(page, info, 'revision');

    await page.getByRole('button', { name: 'Confirmar matrícula' }).click();
    await expect(page).toHaveURL(/\/comprobante\//);
    await auditar(page, info, 'comprobante');
  });

  for (const tema of ['oscuro', 'alto-contraste'] as const) {
    test(`tema ${tema}`, async ({ page }, info) => {
      await ingresar(page);
      await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), tema);
      await auditar(page, info, `inicio-${tema}`);
      await page.goto('/cursos');
      await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), tema);
      await auditar(page, info, `cursos-${tema}`);
    });
  }

  test('ajustes abiertos', async ({ page }, info) => {
    await ingresar(page);
    await page.getByRole('button', { name: 'Ajustes de accesibilidad' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await auditar(page, info, 'ajustes');
  });
});

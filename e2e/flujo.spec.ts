import { expect, test } from '@playwright/test';
import { ingresar } from './ayuda';

test('matrícula de punta a punta con avisos y cruce', async ({ page }) => {
  await ingresar(page);

  await page.getByRole('link', { name: 'Elegir mis cursos' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Elige tus cursos' })).toBeFocused();

  await page.getByRole('link', { name: 'Ver secciones de Ingeniería de Software II' }).click();
  await page.getByRole('button', { name: 'Elegir sección A' }).click();
  await expect(page.getByText('En tu plan', { exact: true })).toBeVisible();

  await page.goto('/cursos/IS-603');
  await expect(page.getByText(/Se cruza con/)).toBeVisible();
  await page.getByRole('button', { name: 'Elegir sección B' }).click();
  await expect(page.getByText('En tu plan', { exact: true })).toBeVisible();

  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: /Mi plan/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Mi plan de matrícula' })).toBeFocused();
  await expect(page.getByRole('heading', { level: 2, name: 'Redes de Computadoras' })).toBeVisible();

  await page.getByRole('button', { name: 'Quitar Redes de Computadoras' }).click();
  await expect(page.getByRole('heading', { level: 2, name: 'Redes de Computadoras' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Deshacer' }).click();
  await expect(page.getByRole('heading', { level: 2, name: 'Redes de Computadoras' })).toBeVisible();

  await page.getByRole('link', { name: /Revisar matrícula/ }).click();
  await expect(page.getByRole('table')).toContainText('7');
  await page.getByRole('button', { name: 'Confirmar matrícula' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /confirmada/ })).toBeFocused();
  await expect(page.getByRole('main').getByText(/Constancia MAT-2027I-/).first()).toBeVisible();
});

test('rutas profundas cargan al recargar', async ({ page }) => {
  await ingresar(page);
  for (const ruta of ['/cursos', '/cursos/IS-605', '/mi-plan', '/cursos?vista=todos&pagina=2']) {
    await page.goto(ruta);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
  await page.goto('/no-existe');
  await expect(page.getByRole('heading', { level: 1, name: 'No encontramos esta página' })).toBeVisible();
});

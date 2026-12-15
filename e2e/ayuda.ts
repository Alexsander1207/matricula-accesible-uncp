import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, type TestInfo } from '@playwright/test';

export const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

/** Entra con el ingreso rápido del modo presentador. */
export async function ingresar(page: Page) {
  await page.goto('/ingreso?presentador=1');
  await page.getByRole('button', { name: 'Ingreso rápido' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /Hola,/ })).toBeVisible();
}

/** Corre axe con WCAG 2.2 AA, adjunta el resultado y falla si hay violaciones. */
export async function auditar(page: Page, testInfo: TestInfo, nombre: string) {
  const resultado = await new AxeBuilder({ page }).withTags(WCAG).analyze();
  await testInfo.attach(`axe-${nombre}.json`, { body: JSON.stringify(resultado.violations, null, 2), contentType: 'application/json' });
  const resumen = resultado.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} nodo(s) · ${v.help}`);
  expect(resumen, `Violaciones de axe en ${nombre}`).toEqual([]);
}

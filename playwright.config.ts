import { defineConfig, devices } from '@playwright/test';

/**
 * E2E con Playwright + axe (ADR-19).
 * Sin E2E_BASE_URL levanta `vite preview` del build; con E2E_BASE_URL prueba esa URL (por ejemplo, producción).
 */
const baseURL = process.env.E2E_BASE_URL ?? 'http://localhost:4173';

/** Por defecto las pruebas entran como alguien que ya vio la bienvenida (ADR-25); bienvenida.spec la prueba aparte. */
const yaVioBienvenida = {
  cookies: [],
  origins: [{ origin: new URL(baseURL).origin, localStorage: [{ name: 'uncp-matricula:v1:bienvenida', value: 'true' }] }],
};

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }], ['json', { outputFile: 'test-results/resultados.json' }]] : 'list',
  use: { baseURL, storageState: yaVioBienvenida, locale: 'es-PE', viewport: { width: 1280, height: 800 }, trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } }],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : { command: 'pnpm preview --port 4173 --strictPort', url: baseURL, reuseExistingServer: !process.env.CI, timeout: 60_000 },
});

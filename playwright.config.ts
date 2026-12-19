import { defineConfig, devices } from '@playwright/test';

// Visual regression tests. Baselines are generated and compared inside the official
// Playwright container in CI, so fonts and rendering match from run to run.
export default defineConfig({
  testDir: 'tests/visual',
  snapshotPathTemplate: '{testDir}/__screenshots__/{projectName}/{arg}{ext}',
  fullyParallel: true,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.002, animations: 'disabled' },
  },
  use: {
    baseURL: 'http://localhost:4173',
    deviceScaleFactor: 1,
  },
  webServer: [
    {
      command: 'pnpm --filter @sweepframe/playground exec vite preview --port 4173 --strictPort',
      url: 'http://localhost:4173',
      reuseExistingServer: !process.env.CI,
    },
    {
      command:
        'pnpm --filter @sweepframe/storybook exec vite preview --outDir dist --port 4174 --strictPort',
      url: 'http://localhost:4174/index.json',
      reuseExistingServer: !process.env.CI,
    },
    {
      command: 'pnpm --filter @sweepframe/docs exec astro preview --port 4175 --ignore-lock',
      url: 'http://localhost:4175/',
      reuseExistingServer: !process.env.CI,
    },
  ],
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Lets a machine without Playwright's browsers point at a local Chrome for quick checks.
        launchOptions: process.env.PW_CHROMIUM_PATH
          ? { executablePath: process.env.PW_CHROMIUM_PATH }
          : {},
      },
    },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});

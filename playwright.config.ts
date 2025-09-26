import { defineConfig, devices } from '@playwright/test';

// TODO:
// - Automate auth suite
// - API login util
// - Automate header suite
// - Select local test reporter
// - Add antd datepicker to rewrite whole date-picker CO from cypress to PW (See how hard will be deconstruct .then())
// - Better logs
// - Automate article suite
// - Navigate method same as in RIPL?
// - Switching envs (local, test)
// - Component objects (Create input CO in FE repo and reuse???)
// - Configure CI
//  - Test trace viewer

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './playwright/tests',
  outputDir: './playwright/test-results', // <-- Test artifacts (screenshots, traces, videos)
  reporter: [[
    'html', {
      title: "Conduit test report",
      outputFolder: './playwright/report',
      open: 'never',
    }]],
  /* Run tests in files in parallel */
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    baseURL: 'http://localhost:3000/',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on',
    screenshot: 'only-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

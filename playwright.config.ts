import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";

// TODO:
// Automate register suite
// - Setup basic framework patterns
// - Ask AI to verify test coverage (DONE)
// API Login util
// Create AI instructions
// Use AI to generate e2e tests for below suites:
// - Login
// - Navigation header
// - Settings
// Implement DB cleanup

// TODO:
// - Select local test reporter
// - Add antd datepicker to rewrite whole date-picker CO from cypress to PW (See how hard will be deconstruct .then())
// - Better logs
// - Automate article suite
// - Navigate method same as in RIPL?
// - Switching envs (local, test)
// - Component objects (Create input CO in FE repo and reuse???)
// - Configure CI
//  - Test trace viewer

dotenv.config({ path: path.resolve(__dirname, ".env") });

export default defineConfig({
    testDir: "./playwright/tests",
    outputDir: "./playwright/test-results", // <-- Test artifacts (screenshots, traces, videos)
    reporter: [
        [
            "html",
            {
                title: "Conduit test report",
                outputFolder: "./playwright/report",
                open: "never",
            },
        ],
    ],
    expect: { timeout: 5_000 },
    /* Run tests in files in parallel */
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    /* Opt out of parallel tests on CI. */
    workers: process.env.CI ? 1 : undefined,
    /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
    use: {
        baseURL: "http://localhost:3000/",
        actionTimeout: 5_000,
        trace: "retain-on-failure",
        screenshot: "only-on-failure",
    },
    projects: [
        {
            name: "chromium",
            use: { ...devices["Desktop Chrome"] },
        },

        // {
        //   name: 'firefox',
        //   use: { ...devices['Desktop Firefox'] },
        // },
    ],
});

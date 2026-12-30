import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";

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

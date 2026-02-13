import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for SauceDemo E2E tests
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
    // Directory containing test files
    testDir: './tests/e2e',

    // Run tests in files in parallel
    fullyParallel: true,

    // Fail the build on CI if you accidentally left test.only in the source code
    forbidOnly: !!process.env.CI,

    // Retry failed tests on CI
    retries: process.env.CI ? 2 : 0,

    // Limit parallel workers on CI for stability
    workers: process.env.CI ? 1 : undefined,

    // Reporter configuration
    reporter: [
        ['html', { open: 'never' }],
        ['list'],
        ...(process.env.CI ? [['github'] as const] : []),
    ],

    // Shared settings for all projects
    use: {
        // Base URL for the application
        baseURL: 'https://www.saucedemo.com',

        // Collect trace on failure for debugging
        trace: 'on-first-retry',

        // Screenshot on failure
        screenshot: 'only-on-failure',

        // Video recording
        video: 'on-first-retry',

        // Viewport size
        viewport: { width: 1280, height: 720 },

        // Action timeout
        actionTimeout: 10000,

        // Navigation timeout
        navigationTimeout: 30000,
    },

    // Global timeout for each test
    timeout: 60000,

    // Expect timeout
    expect: {
        timeout: 10000,
    },

    // Configure projects for major browsers
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
        // Hey. Cross-browser testing!
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] },
        },
        // Here I would put mobile view. But I ran out of time 
    ],

    // Output folder for test artifacts
    outputDir: 'test-results/',
});

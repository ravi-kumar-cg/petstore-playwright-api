import { defineConfig } from '@playwright/test';

export default defineConfig({

    testDir: './tests',

    fullyParallel: true,

    workers: 4,

    retries: 0,

    timeout: 60_000,

    expect: {
        timeout: 10_000
    },

    reporter: [
        ['html', { open: 'never' }],
        ['allure-playwright']
    ],

    use: {
        extraHTTPHeaders: {
            'Accept': 'application/json'
        }
    }
});
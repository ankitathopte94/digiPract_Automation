import { test as base, type Page } from '@playwright/test';
import { LoginPage } from '../pages/login';

type Fixtures = {
    authenticatedPage: Page;
    closeContext: void;
};

function getCredentials() {
    const username = process.env.DIGIPRACT_USERNAME;
    const password = process.env.DIGIPRACT_PASSWORD;

    if (!username || !password) {
        throw new Error(
            'Set DIGIPRACT_USERNAME and DIGIPRACT_PASSWORD in .env/.envdev or the environment to use the authenticatedPage fixture.',
        );
    }

    return { username, password };
}

export const test = base.extend<Fixtures>({
    closeContext: [
        async ({ context }, use) => {
            try {
                await use();
            } finally {
                await context.close();
            }
        },
        { auto: true },
    ],
    authenticatedPage: async ({ page }, use, testInfo) => {
        testInfo.setTimeout(60_000);

        const { username, password } = getCredentials();
        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();
        await loginPage.login(username, password);
        await use(page);
    },
});

export { expect } from '@playwright/test';

import type { Locator, Page } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;
    private readonly username: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.getByRole('textbox', { name: 'Username' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Verify Identity' });

    }

    async navigateToLoginPage(): Promise<void> {
        await this.page.goto('/login', {
            waitUntil: 'domcontentloaded',
            timeout: 60_000,
        });
    }

    async login(username: string, password: string): Promise<void> {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
        await this.page.getByRole('link', { name: 'Dashboard', exact: true }).waitFor({
            state: 'visible',
            timeout: 60_000,
        });
    }
}

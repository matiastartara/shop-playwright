import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly password: Locator;
    readonly submitButton: Locator;
    readonly errorLoginMsg: Locator;
    readonly errorEmail: Locator;
    readonly errorPassword: Locator;
    readonly registerLink: Locator;
    readonly forgotPasswordLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('[data-test="email"]');
        this.password = page.locator('[data-test="password"]');
        this.submitButton = page.locator('[data-test="login-submit"]');
        this.errorLoginMsg = page.locator('[data-test="login-error"]');
        this.errorEmail = page.locator('[data-test="email-error"]');
        this.errorPassword = page.locator('[data-test="password-error"]');
        this.registerLink = page.locator('[data-test="register-link"]');
        this.forgotPasswordLink = page.locator('[data-test="forgot-password-link"]');
    }

    async goto() {
        await this.page.goto('/auth/login');
    }

    async login(email: string, passwd: string) {
        await this.emailInput.fill(email);
        await this.password.fill(passwd);
        await this.submitButton.click();
    }

    // Same as login(), but waits for the backend response: useful for repeated
    // attempts where the error message doesn't change between them.
    async loginAndWaitForResponse(email: string, passwd: string) {
        const response = this.page.waitForResponse(r => r.url().includes('/users/login'));
        await this.login(email, passwd);
        await response;
    }
}
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  protected readonly path = '/auth/login';
  readonly emailInput: Locator;
  readonly password: Locator;
  readonly submitButton: Locator;
  readonly errorLoginMsg: Locator;
  readonly errorEmail: Locator;
  readonly errorPassword: Locator;
  readonly registerLink: Locator;
  readonly forgotPasswordLink: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('[data-test="email"]');
    this.password = page.locator('[data-test="password"]');
    this.submitButton = page.locator('[data-test="login-submit"]');
    this.errorLoginMsg = page.locator('[data-test="login-error"]');
    this.errorEmail = page.locator('[data-test="email-error"]');
    this.errorPassword = page.locator('[data-test="password-error"]');
    this.registerLink = page.locator('[data-test="register-link"]');
    this.forgotPasswordLink = page.locator('[data-test="forgot-password-link"]');
  }

  // waitForResponse: wait for the backend reply. Useful for repeated attempts where
  // the error message doesn't change between them. Leave it off when client-side
  // validation blocks the submit, since no request is sent then.
  async login(email: string, password: string, { waitForResponse = false } = {}) {
    await this.emailInput.fill(email);
    await this.password.fill(password);
    if (!waitForResponse) {
      await this.submitButton.click();
      return;
    }
    const response = this.page.waitForResponse(r => r.url().includes('/users/login'));
    await this.submitButton.click();
    await response;
  }
}

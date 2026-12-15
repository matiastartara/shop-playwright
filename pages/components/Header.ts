import { Page, Locator } from '@playwright/test';

// Top navigation bar, shared by every page.
export class Header {
  readonly signInLink: Locator;
  readonly navMenu: Locator;
  readonly signOutLink: Locator;

  constructor(page: Page) {
    this.signInLink = page.locator('[data-test="nav-sign-in"]');
    this.navMenu = page.locator('[data-test="nav-menu"]');
    this.signOutLink = page.locator('[data-test="nav-sign-out"]');
  }

  async signIn() {
    await this.signInLink.click();
  }

  async logout() {
    await this.navMenu.click();
    await this.signOutLink.click();
  }
}

import { Page, Locator } from '@playwright/test';

export class AccountPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly navMenu: Locator;
  readonly signOutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="page-title"]');
    this.navMenu = page.locator('[data-test="nav-menu"]');
    this.signOutLink = page.locator('[data-test="nav-sign-out"]');
  }

  async logout() {
    await this.navMenu.click();
    await this.signOutLink.click();
  }
}

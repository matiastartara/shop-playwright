import { Page } from '@playwright/test';
import { Header } from './components/Header';

export abstract class BasePage {
  protected abstract readonly path: string;
  readonly header: Header;

  constructor(readonly page: Page) {
    this.header = new Header(page);
  }

  async goto() {
    await this.page.goto(this.path);
  }
}

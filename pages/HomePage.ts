import { Page, Locator, Response } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  protected readonly path = '/';
  readonly productNames: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchResetButton: Locator;
  readonly searchCaption: Locator;
  readonly searchResultCount: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.productNames = page.locator('[data-test="product-name"]');
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');
    this.searchResetButton = page.locator('[data-test="search-reset"]');
    this.searchCaption = page.locator('[data-test="search-caption"]');
    this.searchResultCount = page.locator('[data-test="search-result-count"]');
    this.noResultsMessage = page.locator('[data-test="no-results"]');
  }

  // The grid first renders empty skeleton cards; wait until real names are in.
  async waitForProducts() {
    await this.productNames.filter({ hasText: /\S/ }).first().waitFor();
  }

  async getProductNames() {
    return (await this.productNames.allTextContents()).map(name => name.trim());
  }

  // The API answers search with the non-standard QUERY method and a JSON body { q }.
  async search(term: string): Promise<Response> {
    const response = this.page.waitForResponse(res =>
      res.url().endsWith('/products/search') &&
      res.request().method() === 'QUERY' &&
      res.request().postDataJSON()?.q === term
    );
    await this.searchInput.fill(term);
    await this.searchButton.click();
    return response;
  }

  async resetSearch() {
    await this.searchResetButton.click();
  }
}

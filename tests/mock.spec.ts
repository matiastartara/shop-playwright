import { test, expect } from '@playwright/test';
import { HomePage } from '@pages/HomePage';

// UI tests that control what the API returns, so they don't depend on the shop's live data.
test.describe('Mocked API', () => {
  test('home renders the products the API returns', async ({ page }) => {
    // Let the real request through and change only one field of the response.
    await page.route(url => url.pathname === '/products', async route => {
      const response = await route.fetch();
      const body = await response.json();
      body.data[0].name = 'Mocked Hammer';
      await route.fulfill({ response, json: body });
    });

    const home = new HomePage(page);
    await home.goto();

    await expect(home.productNames.first()).toHaveText('Mocked Hammer');
  });

  test('search shows the empty message when the API returns no products', async ({ page }) => {
    await page.route(url => url.pathname === '/products/search', route =>
      route.fulfill({
        json: { current_page: 1, data: [], from: null, last_page: 1, per_page: 9, to: null, total: 0 },
      })
    );

    const home = new HomePage(page);
    await home.goto();
    await home.waitForProducts();
    await home.search('hammer');

    await expect(home.productNames).toHaveCount(0);
    await expect(home.noResultsMessage).toHaveText('There are no products found.');
  });
});

import { test, expect } from '@playwright/test';
import { HomePage } from '@pages/HomePage';

test.describe('Search', () => {
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.goto();
    await home.waitForProducts();
  });

  for (const term of ['hammer', 'HAMMER', 'Pliers', 'saw']) {
    test(`returns only matching products for "${term}"`, async () => {
      const res = await home.search(term);
      expect(res.ok()).toBeTruthy();

      await expect(home.searchCaption).toHaveText(`Searched for: ${term}`);
      await expect(home.productNames).not.toHaveCount(0);

      // Poll so a half re-rendered grid (old + new cards) doesn't fail or pass by accident.
      const pattern = new RegExp(term, 'i');
      await expect
        .poll(async () => (await home.getProductNames()).filter(name => !pattern.test(name)))
        .toEqual([]);
    });
  }

  test('shows empty message when nothing matches', async () => {
    const term = 'xyz-no-existe-123';
    const res = await home.search(term);
    expect(res.ok()).toBeTruthy();

    await expect(home.searchCaption).toHaveText(`Searched for: ${term}`);
    await expect(home.productNames).toHaveCount(0);
    await expect(home.searchResultCount).toHaveText(`0 products found for '${term}'`);
    await expect(home.noResultsMessage).toHaveText('There are no products found.');
  });

  test('reset restores the full product list', async () => {
    const initialNames = await home.getProductNames();

    await home.search('hammer');
    await expect(home.searchCaption).toBeVisible();

    await home.resetSearch();
    await expect(home.searchCaption).toBeHidden();
    await expect(home.searchInput).toBeEmpty();
    await expect(home.productNames).toHaveText(initialNames);
  });
});

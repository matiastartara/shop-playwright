import { test, expect } from '@playwright/test';
import { HomePage } from '@pages/HomePage';
import { LoginPage } from '@pages/LoginPage'


test.describe('Login', () => {

  test('shows error with invalid credentials', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);
    await home.goto();
    await home.clickOnSignIn();
    await login.login('user@bad.com', '111');

    await expect(login.errorLoginMsg).toBeVisible();
    await expect(login.errorLoginMsg).toHaveText('Invalid email or password');
  });

  test('shows error with invalid email format', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);
    await home.goto();
    await home.clickOnSignIn();
    await login.login('user', '111');

    await expect(login.errorEmailFormat).toBeVisible();
    await expect(login.errorEmailFormat).toHaveText('Email format is invalid');
  });

})


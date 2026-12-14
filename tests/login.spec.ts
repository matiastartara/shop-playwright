import { test, expect } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { AccountPage } from '@pages/AccountPage';
import { HomePage } from '@pages/HomePage';
import { users, newUser } from '@data/users';
import { registerUser } from '@utils/api';

test.describe('Login', () => {
  let login: LoginPage;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    await login.goto();
  });

  test('logs in successfully as customer', async ({ page }) => {
    const account = new AccountPage(page);
    await login.login(users.customer.email, users.customer.password);

    await expect(page).toHaveURL(/\/account$/);
    await expect(account.pageTitle).toHaveText('My account');
    await expect(account.navMenu).toContainText(users.customer.fullName);
  });

  test('logs in successfully as admin', async ({ page }) => {
    const account = new AccountPage(page);
    await login.login(users.admin.email, users.admin.password);

    await expect(page).toHaveURL(/\/admin\/dashboard$/);
    await expect(account.navMenu).toContainText(users.admin.fullName);
  });

  test('shows error with invalid credentials', async () => {
    await login.login('user@bad.com', '111');

    await expect(login.errorLoginMsg).toBeVisible();
    await expect(login.errorLoginMsg).toHaveText('Invalid email or password');
  });

  test('shows error with invalid email format', async () => {
    await login.login('user', '111');

    await expect(login.errorEmail).toBeVisible();
    await expect(login.errorEmail).toHaveText('Email format is invalid');
  });

  test('shows errors with empty email and password', async () => {
    await login.login('', '');

    await expect(login.errorEmail).toHaveText('Email is required');
    await expect(login.errorPassword).toHaveText('Password is required');
  });

  test('shows error with empty email', async () => {
    await login.login('', '111');

    await expect(login.errorEmail).toBeVisible();
    await expect(login.errorEmail).toHaveText('Email is required');
  });

  test('shows error with empty password', async () => {
    await login.login('user@bad.com', '');

    await expect(login.errorPassword).toBeVisible();
    await expect(login.errorPassword).toHaveText('Password is required');
  });

  test('shows error with invalid password length', async () => {
    await login.login('user@bad.com', '1');

    await expect(login.errorPassword).toBeVisible();
    await expect(login.errorPassword).toHaveText('Password length is invalid');
  });

  test('logs out successfully', async ({ page }) => {
    const account = new AccountPage(page);
    const home = new HomePage(page);
    await login.login(users.customer.email, users.customer.password);
    await expect(page).toHaveURL(/\/account$/);

    await account.logout();

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(home.signInButton).toBeVisible();
  });

  test('navigates to register page', async ({ page }) => {
    await login.registerLink.click();

    await expect(page).toHaveURL(/\/auth\/register$/);
  });

  test('navigates to forgot password page', async ({ page }) => {
    await login.forgotPasswordLink.click();

    await expect(page).toHaveURL(/\/auth\/forgot-password$/);
  });

  test('redirects to login when accessing account without session', async ({ page }) => {
    await page.goto('/account');

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(login.submitButton).toBeVisible();
  });

  test('locks account after 3 failed login attempts', async ({ request }) => {
    const user = newUser();
    await registerUser(request, user);

    for (let attempt = 1; attempt <= 3; attempt++) {
      await login.loginAndWaitForResponse(user.email, 'Wrong-pass-1!');
      await expect(login.errorLoginMsg).toHaveText('Invalid email or password');
    }

    await login.loginAndWaitForResponse(user.email, 'Wrong-pass-1!');
    await expect(login.errorLoginMsg).toHaveText('Account locked, too many failed attempts. Please contact the administrator.');

    // Once locked, even the correct password is rejected
    await login.loginAndWaitForResponse(user.email, user.password);
    await expect(login.errorLoginMsg).toHaveText('Account locked, too many failed attempts. Please contact the administrator.');
  });
});

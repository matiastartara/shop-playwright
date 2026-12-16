import { test, expect } from '@playwright/test';
import { newUser } from '@data/users';
import { API_URL, registerUser, loginUser } from '@utils/api';

const bearer = (token: string) => ({ Authorization: `Bearer ${token}` });

test.describe('API - users', () => {
  test('registers a new user', async ({ request }) => {
    const user = newUser();
    const response = await request.post(`${API_URL}/users/register`, { data: user });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toMatchObject({ email: user.email, first_name: user.first_name, last_name: user.last_name });
    expect(body.id).toBeTruthy();
    expect(body).not.toHaveProperty('password');
  });

  test('rejects registering an email that already exists', async ({ request }) => {
    const user = newUser();
    await registerUser(request, user);

    const response = await request.post(`${API_URL}/users/register`, { data: user });

    expect(response.status()).toBe(409);
    expect((await response.json()).email).toContain('A customer with this email address already exists.');
  });

  test('rejects registering with missing required fields', async ({ request }) => {
    const response = await request.post(`${API_URL}/users/register`, { data: {} });

    expect(response.status()).toBe(422);
    expect(Object.keys(await response.json())).toEqual(
      expect.arrayContaining(['first_name', 'last_name', 'email', 'password'])
    );
  });

  test('logs in and returns a bearer token', async ({ request }) => {
    const user = newUser();
    await registerUser(request, user);

    const response = await request.post(`${API_URL}/users/login`, {
      data: { email: user.email, password: user.password },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token_type).toBe('bearer');
    expect(body.access_token).toEqual(expect.any(String));
  });

  test('rejects login with a wrong password', async ({ request }) => {
    const user = newUser();
    await registerUser(request, user);

    const response = await request.post(`${API_URL}/users/login`, {
      data: { email: user.email, password: 'wrong-password' },
    });

    expect(response.status()).toBe(401);
  });

  test('returns the logged-in user from /users/me', async ({ request }) => {
    const user = newUser();
    await registerUser(request, user);
    const token = await loginUser(request, user.email, user.password);

    const response = await request.get(`${API_URL}/users/me`, { headers: bearer(token) });

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({ email: user.email, first_name: user.first_name });
  });

  test('rejects /users/me without a token', async ({ request }) => {
    const response = await request.get(`${API_URL}/users/me`);
    expect(response.status()).toBe(401);
  });

  test('invalidates the token on logout', async ({ request }) => {
    const user = newUser();
    await registerUser(request, user);
    const token = await loginUser(request, user.email, user.password);

    const logout = await request.get(`${API_URL}/users/logout`, { headers: bearer(token) });
    expect(logout.status()).toBe(200);

    const me = await request.get(`${API_URL}/users/me`, { headers: bearer(token) });
    expect(me.status()).toBe(401);
  });
});

test.describe('API - products', () => {
  test('lists products paginated', async ({ request }) => {
    const response = await request.get(`${API_URL}/products`, { params: { page: 1 } });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.current_page).toBe(1);
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.data.length).toBeLessThanOrEqual(body.per_page);
    expect(body.data[0]).toEqual(
      expect.objectContaining({ id: expect.any(String), name: expect.any(String), price: expect.any(Number) })
    );
  });

  test('search returns only matching products', async ({ request }) => {
    // The frontend searches with the non-standard QUERY method.
    const response = await request.fetch(`${API_URL}/products/search`, {
      method: 'QUERY',
      data: { q: 'hammer' },
    });

    expect(response.status()).toBe(200);
    const names: string[] = (await response.json()).data.map((p: { name: string }) => p.name);
    expect(names.length).toBeGreaterThan(0);
    expect(names.filter(name => !/hammer/i.test(name))).toEqual([]);
  });
});

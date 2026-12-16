import { APIRequestContext, expect } from '@playwright/test';

export const API_URL = process.env.API_URL ?? 'https://api.practicesoftwaretesting.com';

export async function registerUser(request: APIRequestContext, user: object) {
  const response = await request.post(`${API_URL}/users/register`, { data: user });
  expect(response.status(), await response.text()).toBe(201);
  return response.json();
}

export async function loginUser(request: APIRequestContext, email: string, password: string): Promise<string> {
  const response = await request.post(`${API_URL}/users/login`, { data: { email, password } });
  expect(response.status(), await response.text()).toBe(200);
  return (await response.json()).access_token;
}

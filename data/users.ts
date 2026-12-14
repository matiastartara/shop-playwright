// Public demo accounts from practicesoftwaretesting.com
export const users = {
  customer: {
    email: 'customer@practicesoftwaretesting.com',
    password: 'welcome01',
    fullName: 'Jane Doe',
  },
  admin: {
    email: 'admin@practicesoftwaretesting.com',
    password: 'welcome01',
    fullName: 'John Doe',
  },
};

// Throwaway user with a unique email, for tests that change account state
// (e.g. lockout after failed attempts) without touching the shared demo accounts.
export function newUser() {
  const id = `${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
  return {
    first_name: 'Qa',
    last_name: 'Automation',
    address: { street: 'Test 123', city: 'Tandil', state: 'Buenos Aires', country: 'AR', postal_code: '7000' },
    phone: '1234567890',
    dob: '1990-01-01',
    email: `qa.${id}@example.com`,
    password: 'Qa-Test!2026xz',
  };
}

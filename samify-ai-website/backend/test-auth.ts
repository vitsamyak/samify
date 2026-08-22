import fs from 'fs';

const API_URL = 'http://localhost:4000/api';
let cookie = '';

const pass = (msg: string) => console.log(`✅ PASS: ${msg}`);
const fail = (msg: string, details?: any) => {
  console.log(`❌ FAIL: ${msg}`, details ? details : '');
  process.exit(1);
};

const runTests = async () => {
  console.log('--- Starting Auth Tests ---');
  const uniqueEmail = `test_${Date.now()}@example.com`;

  // 1. Unauthenticated /api/auth/me
  let res = await fetch(`${API_URL}/auth/me`);
  if (res.status === 401) pass('Unauthenticated /api/auth/me returns 401');
  else fail('Unauthenticated /api/auth/me did not return 401');

  // 2. Successful Registration
  res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: uniqueEmail, password: 'password123', fullName: 'Test User' })
  });
  
  const setCookieHeader = res.headers.get('set-cookie');
  if (res.status === 201 && setCookieHeader && setCookieHeader.includes('token=')) {
    cookie = setCookieHeader.split(';')[0];
    const data = await res.json();
    if (!data.data.passwordHash) pass('Successful Registration & no passwordHash');
    else fail('Registration returned passwordHash!');
  } else {
    fail('Successful Registration failed', await res.text());
  }

  // 3. Duplicate Registration
  res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: uniqueEmail, password: 'password123', fullName: 'Test User' })
  });
  if (res.status === 409) pass('Duplicate Registration returns 409 Conflict');
  else fail('Duplicate Registration did not return 409', res.status);

  // 4. Invalid Registration Data
  res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'notanemail', password: '123' })
  });
  if (res.status === 400) pass('Invalid Registration Data returns 400 Bad Request');
  else fail('Invalid Registration Data did not return 400', res.status);

  // 5. Authenticated /api/auth/me
  res = await fetch(`${API_URL}/auth/me`, {
    headers: { 'Cookie': cookie }
  });
  if (res.status === 200) {
    const data = await res.json();
    if (data.data.email === uniqueEmail) pass('Authenticated /api/auth/me returns user data');
    else fail('Authenticated /api/auth/me returned wrong user');
  } else fail('Authenticated /api/auth/me failed', res.status);

  // Clear cookie manually to test login
  cookie = '';

  // 6. Incorrect Password
  res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: uniqueEmail, password: 'wrongpassword' })
  });
  if (res.status === 401) pass('Incorrect Password returns 401 Unauthorized');
  else fail('Incorrect Password did not return 401', res.status);

  // 7. Nonexistent Account
  res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'nobody@nowhere.com', password: 'password123' })
  });
  if (res.status === 401) pass('Nonexistent Account returns 401 Unauthorized');
  else fail('Nonexistent Account did not return 401', res.status);

  // 8. Successful Login
  res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: uniqueEmail, password: 'password123' })
  });
  const loginCookie = res.headers.get('set-cookie');
  if (res.status === 200 && loginCookie && loginCookie.includes('token=')) {
    cookie = loginCookie.split(';')[0];
    pass('Successful Login sets valid session cookie');
  } else fail('Successful Login failed', res.status);

  // 9. Logout
  res = await fetch(`${API_URL}/auth/logout`, {
    method: 'POST',
    headers: { 'Cookie': cookie }
  });
  if (res.status === 200) pass('Logout successfully invalidates session');
  else fail('Logout failed', res.status);

  // 10. Post-Logout /api/auth/me
  res = await fetch(`${API_URL}/auth/me`, {
    headers: { 'Cookie': cookie } // using old cookie
  });
  if (res.status === 401) pass('Post-Logout /api/auth/me returns 401');
  else fail('Post-Logout /api/auth/me did not return 401', res.status);

  console.log('--- All tests passed! ---');
};

runTests().catch(console.error);

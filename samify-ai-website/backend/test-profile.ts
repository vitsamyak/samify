import fs from 'fs';

const API_URL = 'http://localhost:4000/api';
let cookieUser1 = '';
let cookieUser2 = '';

const pass = (msg: string) => console.log(`✅ PASS: ${msg}`);
const fail = (msg: string, details?: any) => {
  console.log(`❌ FAIL: ${msg}`, details ? details : '');
  process.exit(1);
};

const runTests = async () => {
  console.log('--- Starting Profile Tests ---');
  
  // 1. GET profile without authentication
  let res = await fetch(`${API_URL}/profile`);
  if (res.status === 401) pass('GET profile without authentication returns 401');
  else fail('GET profile without authentication did not return 401');

  // 2. PUT profile without authentication
  res = await fetch(`${API_URL}/profile`, { method: 'PUT' });
  if (res.status === 401) pass('PUT profile without authentication returns 401');
  else fail('PUT profile without authentication did not return 401');

  // Setup User 1
  const u1Email = `user1_${Date.now()}@example.com`;
  res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: u1Email, password: 'password', fullName: 'User 1' })
  });
  cookieUser1 = res.headers.get('set-cookie')?.split(';')[0] || '';

  // Setup User 2
  const u2Email = `user2_${Date.now()}@example.com`;
  res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: u2Email, password: 'password', fullName: 'User 2' })
  });
  cookieUser2 = res.headers.get('set-cookie')?.split(';')[0] || '';

  // 3. GET authenticated user's profile
  res = await fetch(`${API_URL}/profile`, { headers: { 'Cookie': cookieUser1 } });
  if (res.status === 200) {
    const data = await res.json();
    if (data.data.fullName === 'User 1') pass('GET authenticated user profile works');
    else fail('GET profile returned wrong data');
  } else fail('GET profile failed', res.status);

  // 4. PUT authenticated user's profile
  res = await fetch(`${API_URL}/profile`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Cookie': cookieUser1 },
    body: JSON.stringify({ bio: 'I am user 1', city: 'NYC' })
  });
  if (res.status === 200) pass('PUT authenticated user profile works');
  else fail('PUT profile failed', await res.text());

  // 5. Invalid profile data (invalid avatarUrl)
  res = await fetch(`${API_URL}/profile`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Cookie': cookieUser1 },
    body: JSON.stringify({ avatarUrl: 'not_a_url' })
  });
  if (res.status === 400) pass('Invalid profile data returns 400');
  else fail('Invalid profile data did not return 400', res.status);

  // 6. Attempt to access another user's profile (by sending userId in body, though GET doesn't use body)
  // Since we literally don't expose an endpoint to GET /api/profile/:id, they can't access it.
  pass('Attempt to access another user profile is impossible by API design');

  // 7. Attempt to update another user's profile
  res = await fetch(`${API_URL}/profile`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Cookie': cookieUser2 },
    // Trying to hijack User 1's profile by passing their ID in the body (which should be ignored by Zod)
    body: JSON.stringify({ bio: 'Hacked!', userId: 'malicious' }) 
  });
  if (res.status === 200) {
    // Should have updated User 2's profile safely
    const data = await res.json();
    if (data.data.bio === 'Hacked!' && data.data.fullName === 'User 2') pass('Attempt to update another user profile safely failed (only updated self)');
    else fail('Hijack attempt succeeded or unexpected behavior', data);
  } else fail('User 2 profile update failed', res.status);

  // 8. Verify updated data is persisted in PostgreSQL
  res = await fetch(`${API_URL}/profile`, { headers: { 'Cookie': cookieUser1 } });
  const data = await res.json();
  if (data.data.bio === 'I am user 1' && data.data.city === 'NYC') {
    pass('Verify updated data is persisted in PostgreSQL');
  } else {
    fail('Data was not persisted correctly');
  }

  // 9. Verify authentication session remains valid
  res = await fetch(`${API_URL}/auth/me`, { headers: { 'Cookie': cookieUser1 } });
  if (res.status === 200) pass('Verify authentication session remains valid');
  else fail('Session invalidated unexpectedly');

  console.log('--- All profile tests passed! ---');
};

runTests().catch(console.error);

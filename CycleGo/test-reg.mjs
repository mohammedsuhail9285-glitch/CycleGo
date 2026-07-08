async function test() {
  try {
    const regRes = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'New User', email: 'new@example.com', password: 'password123', phone: '1234567890' })
    });
    
    const regData = await regRes.json();
    console.log('Reg Response:', regRes.status, regData);
    
    const setCookie = regRes.headers.get('set-cookie');
    console.log('Set-Cookie Header:', setCookie);
  } catch (err) {
    console.error('Error:', err);
  }
}
test();

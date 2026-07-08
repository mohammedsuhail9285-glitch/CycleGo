async function test() {
  try {
    const loginRes = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@cyclestores.com', password: 'admin123' })
    });
    
    const loginData = await loginRes.json();
    console.log('Login Response:', loginRes.status, loginData);
    
    const setCookie = loginRes.headers.get('set-cookie');
    console.log('Set-Cookie Header:', setCookie);
    
    if (setCookie) {
      const profileRes = await fetch('http://localhost:5000/api/auth/profile', {
        headers: { 'Cookie': setCookie.split(';')[0] }
      });
      const profileData = await profileRes.json();
      console.log('Profile Response:', profileRes.status, profileData);
    }
  } catch (err) {
    console.error('Error:', err);
  }
}
test();

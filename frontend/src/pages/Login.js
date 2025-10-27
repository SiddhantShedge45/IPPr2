import React, { useState } from 'react';

export default function Login() {
  const [u, setU] = useState('');
  const [p, setP] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (u && p) {
      alert('✅ Login Successful!');
    } else {
      alert('⚠️ Please enter username and password');
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: 20 }}>
      <h3>Login</h3>
      <input
        value={u}
        onChange={e => setU(e.target.value)}
        placeholder="Username"
      />
      <input
        value={p}
        onChange={e => setP(e.target.value)}
        placeholder="Password"
        type="password"
      />
      <button type="submit">Login</button>
    </form>
  );
}

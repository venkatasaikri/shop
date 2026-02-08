import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [form, setForm] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/login', {
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (data.success) {
      onLogin(data.user);
      navigate(data.user.role === 'vendor' ? '/dashboard' : '/catalog');
    } else {
      alert(data.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{maxWidth: '300px', margin: 'auto'}}>
      <h2>Login</h2>
      <input placeholder="Username" onChange={e => setForm({...form, username: e.target.value})} />
      <input type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} />
      <button className="primary">Login</button>
    </form>
  );
};
export default Login;
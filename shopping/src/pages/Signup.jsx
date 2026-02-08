import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [form, setForm] = useState({ username: '', password: '', role: 'user' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/register', {
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (data.success) {
      alert("Success! Please Login");
      navigate('/login');
    } else {
      alert(data.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{maxWidth: '300px', margin: 'auto'}}>
      <h2>Signup</h2>
      <input placeholder="Username" onChange={e => setForm({...form, username: e.target.value})} />
      <input type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} />
      <select onChange={e => setForm({...form, role: e.target.value})}>
        <option value="user">Customer</option>
        <option value="vendor">Vendor</option>
      </select>
      <button className="primary">Register</button>
    </form>
  );
};
export default Signup;
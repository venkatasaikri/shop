import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddProduct = ({ user }) => {
  const [form, setForm] = useState({ title: '', price: '', category: '', image: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:5000/api/products', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ ...form, vendorId: user.id })
    });
    navigate('/dashboard');
  };

  return (
    <form onSubmit={handleSubmit} style={{maxWidth:'400px', margin:'auto'}}>
      <h2>Add Product</h2>
      <input placeholder="Title" onChange={e => setForm({...form, title: e.target.value})} required />
      <input type="number" placeholder="Price" onChange={e => setForm({...form, price: e.target.value})} required />
      <input placeholder="Category" onChange={e => setForm({...form, category: e.target.value})} required />
      <input placeholder="Image URL" onChange={e => setForm({...form, image: e.target.value})} />
      <button className="primary">Add Product</button>
    </form>
  );
};
export default AddProduct;
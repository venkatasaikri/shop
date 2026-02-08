import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const VendorDashboard = ({ user }) => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const fetchData = async () => {
    const pRes = await fetch('http://localhost:5000/api/products');
    const oRes = await fetch('http://localhost:5000/api/orders');
    const pData = await pRes.json();
    const oData = await oRes.json();

    setProducts(pData.filter(p => p.vendorId === user.id));
    setOrders(oData); // In real app, filter orders that contain vendor's items
  };

  useEffect(() => { fetchData(); }, []);

  const deleteProduct = async (id) => {
    await fetch(`http://localhost:5000/api/products/${id}`, { method: 'DELETE' });
    fetchData();
  };

  return (
    <div>
      <h2>Vendor Dashboard</h2>
      <div className="card">
        <h3>My Products</h3>
        {products.map(p => (
          <div key={p.id} style={{display:'flex', justifyContent:'space-between', marginBottom:'10px'}}>
            <span>{p.title} - ${p.price}</span>
            <button className="danger" onClick={() => deleteProduct(p.id)}>Delete</button>
          </div>
        ))}
        {products.length === 0 && <p>No products uploaded.</p>}
      </div>

      <div className="card">
        <h3>Recent System Orders</h3>
        {orders.map(o => (
          <div key={o.id} style={{borderBottom:'1px solid #eee', padding:'5px'}}>
            Order #{o.id} - Total: ${o.total}
          </div>
        ))}
      </div>
    </div>
  );
};
export default VendorDashboard;
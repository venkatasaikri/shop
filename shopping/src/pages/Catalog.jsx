import React, { useEffect, useState } from 'react';

const Catalog = ({ addToCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Catalog</h2>
      <div className="grid">
        {products.map(p => (
          <div key={p.id} className="card">
            <img src={p.image || 'https://via.placeholder.com/150'} alt={p.title} />
            <b>{p.title}</b>
            <p>${p.price}</p>
            <button className="primary" onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Catalog;
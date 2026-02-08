import React from 'react';

const Cart = ({ cart, user, removeFromCart, clearCart }) => {
  const checkout = async () => {
    if(!user) return alert("Please login");
    await fetch('http://localhost:5000/api/orders', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        userId: user.id,
        items: cart,
        total: cart.reduce((sum, i) => sum + Number(i.price), 0)
      })
    });
    clearCart();
    alert("Order Placed!");
  };

  return (
    <div>
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? <p>Cart is empty</p> : (
        <>
          {cart.map((item, idx) => (
            <div key={idx} style={{display:'flex', justifyContent:'space-between', borderBottom:'1px solid #eee', padding:'10px'}}>
              <span>{item.title}</span>
              <span>${item.price} <button className="danger" onClick={() => removeFromCart(idx)}>X</button></span>
            </div>
          ))}
          <h3>Total: ${cart.reduce((sum, i) => sum + Number(i.price), 0).toFixed(2)}</h3>
          <button className="primary" onClick={checkout}>Checkout</button>
        </>
      )}
    </div>
  );
};
export default Cart;
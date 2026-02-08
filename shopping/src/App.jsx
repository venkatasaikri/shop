import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import VendorDashboard from './pages/VendorDashboard';
import AddProduct from './pages/AddProduct';
import Catalog from './pages/Catalog';
import Cart from './pages/Cart';
import Orders from './pages/Orders'; // <--- IMPORT HERE
import './App.css';

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  const handleLogin = (userData) => setUser(userData);
  const handleLogout = () => { setUser(null); setCart([]); };
  const addToCart = (product) => setCart([...cart, product]);
  
  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };
  const clearCart = () => setCart([]);

  return (
    <Router>
      <Navbar user={user} cartCount={cart.length} onLogout={handleLogout} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to={user ? (user.role === 'vendor' ? "/dashboard" : "/catalog") : "/login"} />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Vendor Routes */}
          <Route path="/dashboard" element={user?.role === 'vendor' ? <VendorDashboard user={user} /> : <Navigate to="/login" />} />
          <Route path="/add-product" element={user?.role === 'vendor' ? <AddProduct user={user} /> : <Navigate to="/login" />} />
          
          {/* User Routes */}
          <Route path="/catalog" element={<Catalog addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} user={user} removeFromCart={removeFromCart} clearCart={clearCart} />} />
          <Route path="/orders" element={<Orders user={user} />} /> {/* <--- ROUTE ADDED */}
        </Routes>
      </div>
    </Router>
  );
}
export default App;
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ user, cartCount, onLogout }) => (
  <nav>
    <div style={{fontWeight:'bold'}}>E-Shop {user && `(${user.role})`}</div>
    <div>
      {!user ? (
        <>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </>
      ) : (
        <>
          {user.role === 'vendor' ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/add-product">Add Product</Link>
            </>
          ) : (
            <>
              <Link to="/catalog">Catalog</Link>
              <Link to="/orders">My Orders</Link> {/* <--- NEW LINK */}
              <Link to="/cart">Cart ({cartCount})</Link>
            </>
          )}
          <button onClick={onLogout}>Logout</button>
        </>
      )}
    </div>
  </nav>
);
export default Navbar;
import React, { useState, useEffect } from 'react';

const Orders = ({ user }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Fetch Orders on Page Load
  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/orders');
      const data = await res.json();
      
      // Filter: Only show orders belonging to the logged-in user
      const myOrders = data.filter(order => order.userId === user.id);
      setOrders(myOrders);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setLoading(false);
    }
  };

  // 2. Handle Delete (Cancel Order)
  const handleDelete = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}`, {
        method: 'DELETE',
      });
      const data = await res.json();

      if (data.success) {
        alert("Order Cancelled!");
        // Refresh list: Remove the deleted order from state without reloading
        setOrders(orders.filter(order => order.id !== orderId));
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error("Error deleting order:", err);
    }
  };

  if (!user) return <div className="container">Please Login to view orders.</div>;
  if (loading) return <div className="container">Loading your orders...</div>;

  return (
    <div className="container">
      <h2>My Order History</h2>
      
      {orders.length === 0 ? (
        <p>You have no past orders.</p>
      ) : (
        <div style={styles.list}>
          {orders.map((order) => (
            <div key={order.id} style={styles.card}>
              <div style={styles.header}>
                <span><strong>Order ID:</strong> {order.id}</span>
                <span style={{color: '#666', fontSize:'0.9rem'}}>{order.date}</span>
              </div>

              <div style={styles.items}>
                {order.items.map((item, index) => (
                  <div key={index} style={styles.itemRow}>
                    <img src={item.image} alt="mini" style={{width:'30px', height:'30px', marginRight:'10px', objectFit:'contain'}} />
                    <span>{item.title}</span>
                  </div>
                ))}
              </div>

              <div style={styles.footer}>
                <span style={{fontSize:'1.1rem', fontWeight:'bold', color:'green'}}>
                  Total: ${order.total.toFixed(2)}
                </span>
                <button 
                  onClick={() => handleDelete(order.id)} 
                  style={styles.deleteBtn}
                >
                  Cancel Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Inline Styles for this page
const styles = {
  list: { display: 'flex', flexDirection: 'column', gap: '20px' },
  card: { border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' },
  header: { display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '10px' },
  items: { marginBottom: '15px' },
  itemRow: { display: 'flex', alignItems: 'center', marginBottom: '5px', fontSize: '0.95rem' },
  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid #eee' },
  deleteBtn: { backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }
};

export default Orders;
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
const app = express();
const PORT = 5000;

// --- 1. CONFIGURATION ---
// connecting to your Cloud Database "ecommerce_db"
const MONGO_URI = 'mongodb+srv://analavishnu4_db_user:10dNfPgk8YQiGIqI@krishna.6yy2ndb.mongodb.net/ecommerce_db?appName=krishna';

// --- 2. MIDDLEWARE ---
app.use(cors());
app.use(express.json());

// --- 3. CONNECT TO MONGODB ATLAS ---
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas (Cloud)'))
  .catch(err => {
    console.error('❌ Cloud Connection Error:', err.message);
  });

// --- 4. DATA MODELS (Schemas) ---

// User Schema
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'vendor'], default: 'user' }
});
const User = mongoose.model('User', userSchema);

// Product Schema
const productSchema = new mongoose.Schema({
  title: String,
  price: Number,
  category: String,
  image: String,
  description: String,
  vendorId: String
});
// Helper: Frontend uses 'id', Backend uses '_id'. This maps them.
productSchema.set('toJSON', { virtuals: true });
const Product = mongoose.model('Product', productSchema);

// Order Schema
const orderSchema = new mongoose.Schema({
  userId: String,
  items: Array,
  total: Number,
  date: { type: String, default: () => new Date().toLocaleString() }
});
orderSchema.set('toJSON', { virtuals: true });
const Order = mongoose.model('Order', orderSchema);

// --- 5. INITIAL DATA SEEDING ---
// Checks if products exist. If not, loads them from FakeStoreAPI.
const seedDatabase = async () => {
  try {
    if (mongoose.connection.readyState !== 1) return;

    const count = await Product.countDocuments();
    if (count === 0) {
      console.log('⚙️ Database is empty. Seeding sample data...');
      const res = await axios.get('https://fakestoreapi.com/products');
      
      const products = res.data.map(p => ({
        title: p.title,
        price: p.price,
        category: p.category,
        image: p.image,
        description: p.description,
        vendorId: 'system'
      }));

      await Product.insertMany(products);
      console.log('✅ Seeded database with sample products');
    }
  } catch (err) {
    console.error('Seed Error:', err.message);
  }
};
// Run seed check after 3 seconds
setTimeout(seedDatabase, 3000);

// --- 6. API ROUTES ---

// === AUTHENTICATION ===
app.post('/api/register', async (req, res) => {
  try {
    const { username, password, role } = req.body;
    
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Username taken' });
    }

    const newUser = new User({ username, password, role });
    await newUser.save();
    
    res.json({ success: true, message: 'Registration successful' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username, password });

    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    res.json({ 
      success: true, 
      user: { id: user._id, username: user.username, role: user.role } 
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// === PRODUCTS ===
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.json({ success: true, product: newProduct });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: "Error deleting product" });
  }
});

// === ORDERS ===
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.json({ success: true, order: newOrder });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE ORDER (Cancel)
app.delete('/api/orders/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Order.findByIdAndDelete(id);
    res.json({ success: true, message: "Order cancelled" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// --- 7. START SERVER ---
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
// 1. IMPORT DEPENDENCIES
require('dotenv').config(); // Loads .env file contents into process.env
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// 2. INITIALIZE APP
const app = express();
const PORT = process.env.PORT || 5001;

// 3. MIDDLEWARE
app.use(cors()); // Allows cross-origin requests
app.use(express.json()); // Allows server to accept JSON in request body

// 4. DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully.'))
.catch(err => console.error('MongoDB connection error:', err));

// 5. DEFINE A MONGOOSE SCHEMA & MODEL
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  imageUrl: { type: String },
});

const Product = mongoose.model('Product', productSchema);

// 6. DEFINE API ROUTES
app.get('/', (req, res) => {
  res.send('E-commerce Backend is running!');
});

// GET all products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products' });
  }
});
// GET a single product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product' });
  }
});

// (OPTIONAL) A one-time route to add sample data.
// Visit http://localhost:5001/api/seed in your browser ONCE to add data.
app.get('/api/seed', async (req, res) => {
  await Product.deleteMany({}); // Clear existing products

  const sampleProducts = [
    { name: 'Classic T-Shirt', price: 25.99, imageUrl: 'https://via.placeholder.com/150' },
    { name: 'Denim Jeans', price: 45.50, imageUrl: 'https://via.placeholder.com/150' },
    { name: 'Leather Jacket', price: 120.00, imageUrl: 'https://via.placeholder.com/150' },
  ];

  await Product.insertMany(sampleProducts);
  res.send('Sample products seeded!');
});


// 7. START THE SERVER
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
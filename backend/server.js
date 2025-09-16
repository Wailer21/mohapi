const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const { readJSON, writeJSON, nextId } = require('./db');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// --- Products CRUD ---
app.get('/api/products', (req, res) => {
  res.json(readJSON('products.json'));
});

app.post('/api/products', (req, res) => {
  const products = readJSON('products.json');
  const payload = req.body || {};
  const item = {
    id: nextId(products),
    name: payload.name || 'Item',
    category: payload.category || 'General',
    price: Number(payload.price) || 0,
    stock: Number(payload.stock) || 0
  };
  products.push(item);
  writeJSON('products.json', products);
  res.json(item);
});

app.put('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const products = readJSON('products.json');
  const idx = products.findIndex(p => Number(p.id) === id);
  if (idx === -1) return res.status(404).json({ error: 'Product not found' });
  const merged = { ...products[idx], ...req.body };
  if (merged.price !== undefined) merged.price = Number(merged.price);
  if (merged.stock !== undefined) merged.stock = Number(merged.stock);
  products[idx] = merged;
  writeJSON('products.json', products);
  res.json(products[idx]);
});

app.delete('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const products = readJSON('products.json');
  const filtered = products.filter(p => Number(p.id) !== id);
  writeJSON('products.json', filtered);
  res.json({ success: true });
});

// --- Customers ---
app.get('/api/customers', (req, res) => {
  res.json(readJSON('customers.json'));
});

app.post('/api/customers', (req, res) => {
  const customers = readJSON('customers.json');
  const payload = req.body || {};
  const customer = {
    id: nextId(customers),
    name: payload.name || 'Customer',
    email: payload.email || '',
    loyalty: Number(payload.loyalty) || 0
  };
  customers.push(customer);
  writeJSON('customers.json', customers);
  res.json(customer);
});

// --- Sales ---
app.get('/api/sales', (req, res) => {
  res.json(readJSON('sales.json'));
});

app.post('/api/sales', (req, res) => {
  const sales = readJSON('sales.json');
  const products = readJSON('products.json');
  const payload = req.body || {};

  const product = products.find(p => Number(p.id) === Number(payload.productId));
  const price = Number(payload.price || (product ? product.price : 0));
  const qty = Number(payload.qty || payload.quantity || 1);
  const total = Number(payload.total) || price * qty;

  const sale = {
    id: nextId(sales),
    productId: Number(payload.productId),
    productName: payload.productName || (product ? product.name : 'Item'),
    qty,
    price,
    total,
    date: payload.date || new Date().toISOString().slice(0,10)
  };
  sales.push(sale);
  writeJSON('sales.json', sales);

  // deduct stock if product exists
  if (product) {
    product.stock = Math.max(0, Number(product.stock || 0) - qty);
    const idx = products.findIndex(p => Number(p.id) === Number(product.id));
    products[idx] = product;
    writeJSON('products.json', products);
  }

  res.json(sale);
});

// Health check
app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

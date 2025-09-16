import axios from 'axios';
import mockProducts from './mock/products.json';
import mockCustomers from './mock/customers.json';
import mockSales from './mock/sales.json';

const api = axios.create({ baseURL: '/api', timeout: 4000 });

const isUp = async () => {
  try { await api.get('/health'); return true; } catch { return false; }
};

export const fetchProducts = async () => {
  try { const r = await api.get('/products'); return r.data; } catch { return mockProducts; }
};
export const createProduct = async (payload) => {
  try { const r = await api.post('/products', payload); return r.data; } catch { return { id: Date.now(), ...payload }; }
};
export const updateProduct = async (id, payload) => {
  try { const r = await api.put(`/products/${id}`, payload); return r.data; } catch { return { id, ...payload }; }
};
export const deleteProduct = async (id) => {
  try { await api.delete(`/products/${id}`); return true; } catch { return true; }
};

export const fetchCustomers = async () => {
  try { const r = await api.get('/customers'); return r.data; } catch { return mockCustomers; }
};
export const createCustomer = async (payload) => {
  try { const r = await api.post('/customers', payload); return r.data; } catch { return { id: Date.now(), ...payload }; }
};

export const fetchSales = async () => {
  try { const r = await api.get('/sales'); return r.data; } catch { return mockSales; }
};
export const createSale = async (payload) => {
  try { const r = await api.post('/sales', payload); return r.data; } catch { return { id: Date.now(), ...payload, total: payload.qty * payload.price }; }
};

export const checkBackend = isUp;

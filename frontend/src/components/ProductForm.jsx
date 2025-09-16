import React, { useEffect, useState } from 'react';

export default function ProductForm({ onSave, product }){
  const [form, setForm] = useState({ name:'', category:'Beverages', price:'', stock:'' });

  useEffect(()=>{
    if(product) setForm(product);
  }, [product]);

  const handleSubmit = (e)=>{
    e.preventDefault();
    if(!form.name || !form.price) return;
    onSave({ ...form, price: parseFloat(form.price), stock: parseInt(form.stock||0,10) });
    if(!product) setForm({ name:'', category:'Beverages', price:'', stock:'' });
  };

  return (
    <form onSubmit={handleSubmit} style={{
      maxWidth: '600px',
      margin: '20px auto',
      padding: '20px',
      background: 'linear-gradient(135deg, #1e40af, #60a5fa)', // Blue gradient, similar to Dashboard
      borderRadius: '16px',
      boxShadow: '0 6px 16px rgba(0, 0, 0, 0.3)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '15px',
      fontFamily: "'Roboto', sans-serif",
      color: '#ffffff',
    }}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={e=>setForm({...form, name:e.target.value})}
        required
        style={{
          padding: '12px',
          fontSize: '16px',
          borderRadius: '8px',
          border: '1px solid #ffffff33',
          backgroundColor: '#ffffff1a',
          color: '#ffffff',
          outline: 'none',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
          transition: 'all 0.3s ease',
        }}
      />
      <select
        value={form.category}
        onChange={e=>setForm({...form, category:e.target.value})}
        style={{
          padding: '12px',
          fontSize: '16px',
          borderRadius: '8px',
          border: '1px solid #ffffff33',
          backgroundColor: '#ffffff1a',
          color: '#ffffff',
          outline: 'none',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
          transition: 'all 0.3s ease',
          appearance: 'none', // Remove default select arrow
          backgroundImage: 'url("data:image/svg+xml;utf8,<svg fill=\'white\' height=\'24\' viewBox=\'0 0 24 24\' width=\'24\' xmlns=\'http://www.w3.org/2000/svg\'><path d=\'M7 10l5 5 5-5z\'/><path d=\'M0 0h24v24H0z\' fill=\'none\'/></svg>")',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 10px center',
        }}
      >
        <option>Beverages</option>
        <option>Bakery</option>
        <option>Snacks</option>
      </select>
      <input
        type="number"
        step="0.01"
        placeholder="Price"
        value={form.price}
        onChange={e=>setForm({...form, price:e.target.value})}
        required
        style={{
          padding: '12px',
          fontSize: '16px',
          borderRadius: '8px',
          border: '1px solid #ffffff33',
          backgroundColor: '#ffffff1a',
          color: '#ffffff',
          outline: 'none',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
          transition: 'all 0.3s ease',
        }}
      />
      <input
        type="number"
        placeholder="Stock"
        value={form.stock}
        onChange={e=>setForm({...form, stock:e.target.value})}
        style={{
          padding: '12px',
          fontSize: '16px',
          borderRadius: '8px',
          border: '1px solid #ffffff33',
          backgroundColor: '#ffffff1a',
          color: '#ffffff',
          outline: 'none',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
          transition: 'all 0.3s ease',
        }}
      />
      <button
        type="submit"
        style={{
          padding: '12px',
          fontSize: '16px',
          fontWeight: '600',
          background: 'linear-gradient(45deg, #16a34a, #4ade80)', // Green gradient, like Dashboard's Units in Stock
          color: '#ffffff',
          border: 'none',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}
      >
        {product ? "Update" : "Add"} Product
      </button>
    </form>
  );
}
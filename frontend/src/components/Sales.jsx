import React, { useEffect, useState } from 'react';
import { fetchProducts, fetchSales, createSale } from '../api';

export default function Sales(){
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [form, setForm] = useState({ productId:'', qty:1, price:0 });
  const [cart, setCart] = useState([]);

  useEffect(()=>{
    (async ()=>{
      const prods = await fetchProducts();
      setProducts(prods);
      setSales(await fetchSales());
      if(prods.length) setForm(f=>({...f, productId: prods[0].id, price: prods[0].price }));
    })();
  }, []);

  const onProdChange = (id)=>{
    const p = products.find(x=>x.id===Number(id));
    setForm({ ...form, productId: Number(id), price: p?.price || 0 });
  };

  const addToCart = (e)=>{
    e.preventDefault();
    const p = products.find(x=>x.id===Number(form.productId));
    if(!p) return;

    const item = {
      productId: Number(form.productId),
      productName: p.name,
      qty: Number(form.qty),
      price: Number(form.price),
      total: Number(form.qty) * Number(form.price)
    };

    setCart([...cart, item]);
  };

  const checkout = async ()=>{
    const date = new Date().toISOString().slice(0,10);
    for(const item of cart){
      const payload = { ...item, date };
      const saved = await createSale(payload);
      setSales(prev => [...prev, saved]);
    }
    setCart([]);
  };

  return (
    <div style={{
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '30px',
      fontFamily: "'Roboto', sans-serif",
      background: 'transparent',
      minHeight: '100vh',
      color: '#f7fafc',
    }}>
      <h2 style={{
        fontSize: '36px',
        fontWeight: '700',
        color: '#080808ff',
        marginBottom: '30px',
      }}>
        Sales
      </h2>
      
      
      <div style={{
        background: 'linear-gradient(135deg, #2d3748, #4a5568)',
        borderRadius: '16px',
        padding: '25px',
        boxShadow: '0 6px 16px rgba(0, 0, 0, 0.3)',
        marginBottom: '25px',
      }}>
        <form style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }} onSubmit={addToCart}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {products.map(p=>(
              <label key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#e2e8f0' }}>
                <input
                  type="radio"
                  name="saleProduct"
                  checked={Number(form.productId) === p.id}
                  onChange={()=>onProdChange(p.id)}
                  style={{ margin: '0' }}
                />
                <span>{p.name}</span>
              </label>
            ))}
          </div>

          <input 
            style={inputStyle} 
            type="number" 
            min="1" 
            value={form.qty} 
            onChange={e=>setForm({...form, qty:e.target.value})}
          />
          <input 
            style={inputStyle} 
            type="number" 
            step="0.01" 
            value={form.price} 
            onChange={e=>setForm({...form, price:e.target.value})}
          />
          <button style={buttonStyle}>Add to Cart</button>
        </form>
      </div>

      {/* Cart */}
      <div style={{
        background: 'linear-gradient(135deg, #1a202c, #2d3748)', 
        borderRadius: '16px',
        padding: '25px',
        boxShadow: '0 6px 16px rgba(0, 0, 0, 0.3)',
        marginBottom: '25px',
      }}>
        <strong style={{ fontSize: '20px', color: '#f7fafc' }}>Cart</strong>
        <hr style={{ border: 'none', borderTop: '1px solid #718096', margin: '15px 0' }}/>
        {cart.length === 0 ? (
          <p style={{ color: '#a0aec0' }}>No items in cart</p>
        ) : (
          <>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>Item</th>
                  <th style={thStyle}>Qty</th>
                  <th style={thStyle}>Price</th>
                  <th style={thStyle}>Total</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((c, i)=>(
                  <tr key={i} style={{ borderBottom: '1px solid #4a5568' }}>
                    <td style={tdStyle}>{c.productName}</td>
                    <td style={tdStyle}>{c.qty}</td>
                    <td style={tdStyle}>M{c.price.toFixed(2)}</td>
                    <td style={tdStyle}>M{c.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button style={buttonStyle} onClick={checkout}>Checkout</button>
          </>
        )}
      </div>

    
      <div style={{
        background: 'linear-gradient(135deg, #2a1f33, #4a1d4f)',
        borderRadius: '16px',
        padding: '25px',
        boxShadow: '0 6px 16px rgba(0, 0, 0, 0.3)',
      }}>
        <strong style={{ fontSize: '20px', color: '#f7fafc' }}>Recent Sales</strong>
        <hr style={{ border: 'none', borderTop: '1px solid #718096', margin: '15px 0' }}/>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Item</th>
              <th style={thStyle}>Qty</th>
              <th style={thStyle}>Price</th>
              <th style={thStyle}>Total</th>
            </tr>
          </thead>
          <tbody>
            {sales.map(s=>(
              <tr key={s.id} style={{ borderBottom: '1px solid #4a5568' }}>
                <td style={tdStyle}>{s.date}</td>
                <td style={tdStyle}>{s.productName}</td>
                <td style={tdStyle}>{s.qty}</td>
                <td style={tdStyle}>M{(s.price).toFixed(2)}</td>
                <td style={tdStyle}>M{(s.total || (s.qty*s.price)).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: '10px',
  borderRadius: '8px',
  border: '1px solid #cbd5e0',
  background: 'transparent',
  color: '#f7fafc'
};

const buttonStyle = {
  padding: '10px 15px',
  borderRadius: '8px',
  border: 'none',
  background: 'linear-gradient(45deg, #553c9a, #805ad5)',
  color: '#f7fafc',
  fontWeight: '600',
  cursor: 'pointer',
  gridColumn: 'span 3',
  marginTop: '10px'
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginBottom: '20px',
  fontSize: '15px'
};

const thStyle = {
  textAlign: 'left',
  padding: '10px',
  borderBottom: '2px solid #718096',
  color: '#e2e8f0',
  fontWeight: '600'
};

const tdStyle = {
  padding: '10px',
  color: '#edf2f7'
};

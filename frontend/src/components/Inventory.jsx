import React, { useEffect, useState } from 'react';
import { fetchProducts, updateProduct } from '../api';

export default function Inventory(){
  const [products, setProducts] = useState([]);
  const [delta, setDelta] = useState(1);
  const [selected, setSelected] = useState('');

  useEffect(()=>{
    (async ()=>{
      const prods = await fetchProducts();
      setProducts(prods);
      if(prods.length) setSelected(prods[0].id);
    })();
  }, []);

  const adjust = async (sign)=>{
    const id = Number(selected);
    const idx = products.findIndex(p=>p.id===id);
    if(idx<0) return;
    const p = products[idx];
    const newStock = Math.max(0,(p.stock ?? 0) + (sign*Number(delta)));
    const updated = await updateProduct(id, { ...p, stock:newStock });
    const next = [...products]; next[idx]=updated; setProducts(next);
  };

  return (
    <div style={{
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '30px',
      fontFamily: "'Roboto', sans-serif",
      background: 'transparent',
      minHeight: '100vh',
      color: '#050505ff'
    }}>
      <h2 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '30px' }}>Inventory</h2>

    
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr 2fr',
        gap: '15px',
        background: 'linear-gradient(135deg, #2d3748, #4a5568)',
        padding: '25px',
        borderRadius: '16px',
        boxShadow: '0 6px 16px rgba(0,0,0,0.3)',
        marginBottom: '25px'
      }}>
        <select 
          value={selected} 
          onChange={e=>setSelected(e.target.value)}
          style={{
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #cbd5e0',
            background: 'transparent',
            color: '#f7fafc'
          }}
        >
          {products.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
        </select>

        <input 
          type="number" 
          min="1" 
          value={delta} 
          onChange={e=>setDelta(e.target.value)}
          style={{
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #cbd5e0',
            background: 'transparent',
            color: '#f7fafc'
          }}
        />

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={()=>adjust(1)}
            style={buttonStyleSecondary}
          >
            Add Stock
          </button>
          <button 
            onClick={()=>adjust(-1)}
            style={buttonStylePrimary}
          >
            Deduct
          </button>
        </div>
      </div>

    
      <div style={{
        background: 'linear-gradient(135deg, #1a202c, #2d3748)',
        borderRadius: '16px',
        padding: '25px',
        boxShadow: '0 6px 16px rgba(0,0,0,0.3)'
      }}>
        <strong style={{ fontSize: '20px', color: '#f7fafc' }}>On-hand</strong>
        <hr style={{ border: 'none', borderTop: '1px solid #718096', margin: '15px 0' }}/>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '15px' }}>
          <thead>
            <tr>
              <th style={thStyle}>Item</th>
              <th style={thStyle}>Category</th>
              <th style={thStyle}>Price</th>
              <th style={thStyle}>Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p=>(
              <tr key={p.id} style={{ borderBottom: '1px solid #4a5568' }}>
                <td style={tdStyle}>{p.name}</td>
                <td style={{ ...tdStyle, color: '#cbd5e0', fontWeight: '500' }}>{p.category}</td>
                <td style={tdStyle}>M{p.price.toFixed(2)}</td>
                <td style={tdStyle}>{p.stock ?? 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


const buttonStylePrimary = {
  padding: '10px 15px',
  borderRadius: '8px',
  border: 'none',
  background: 'linear-gradient(45deg, #805ad5, #b83280)',
  color: '#f7fafc',
  fontWeight: '600',
  cursor: 'pointer'
};

const buttonStyleSecondary = {
  ...buttonStylePrimary,
  background: 'linear-gradient(45deg, #4a5568, #718096)'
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

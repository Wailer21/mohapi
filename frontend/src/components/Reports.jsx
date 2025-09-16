import React, { useEffect, useState } from 'react';
import { fetchProducts, fetchSales } from '../api';

export default function Reports(){
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);

  useEffect(()=>{
    (async ()=>{
      setProducts(await fetchProducts());
      setSales(await fetchSales());
    })();
  }, []);

  const revenue = sales.reduce((s,x)=>s+(x.total || (x.qty*x.price)),0);
  const itemsSold = sales.reduce((s,x)=>s+x.qty,0);

  // extra metrics moved from Dashboard
  const totalStock = products.reduce((s, p) => s + (p.stock || p.quantity || 0), 0);
  const stockValue = products.reduce((s, p) => s + (p.price * (p.stock || p.quantity || 0)), 0);
  
  // Identify low-stock products (stock or quantity ≤ 10) - moved from Dashboard
  const lowStockProducts = products.filter(p => (p.stock || p.quantity || 0) <= 10);
  const lowStockMessage = lowStockProducts.length > 0
    ? `Low Stock Alert: ${lowStockProducts.map(p => `${p.name || 'Unnamed'} (${p.stock || p.quantity || 0} units)`).join(', ')}`
    : null;

  return (
    <div style={{ 
      maxWidth: "1200px", 
      margin: "0 auto", 
      padding: "30px", 
      fontFamily: "'Roboto', sans-serif", 
      color: "#f7fafc" 
    }}>
      <h2 style={{ 
        fontSize: "32px", 
        fontWeight: "700", 
        marginBottom: "25px", 
        color: "#050505ff" 
      }}>
        Reports
      </h2>

      {lowStockMessage && (
        <div style={{
          background: 'linear-gradient(45deg, #702459, #b83280)',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
          textAlign: 'center',
          fontSize: '18px',
          fontWeight: '600',
          color: '#f7fafc',
          marginBottom: '40px',
          border: '1px solid #b83280',
        }}>
          {lowStockMessage}
        </div>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px",
        marginBottom: "35px"
      }}>
        <div style={cardStyle}><div style={labelStyle}>Revenue</div><div style={valueStyle}>M{revenue.toFixed(2)}</div></div>
        <div style={cardStyle}><div style={labelStyle}>Items Sold</div><div style={valueStyle}>{itemsSold}</div></div>
        <div style={cardStyle}><div style={labelStyle}>Avg Ticket</div><div style={valueStyle}>M{(itemsSold? revenue/itemsSold:0).toFixed(2)}</div></div>

        {/* New KPIs from Dashboard */}
        <div style={cardStyle}><div style={labelStyle}>Products</div><div style={valueStyle}>{products.length}</div></div>
        <div style={cardStyle}><div style={labelStyle}>Units in Stock</div><div style={valueStyle}>{totalStock}</div></div>
        <div style={cardStyle}><div style={labelStyle}>Inventory Value</div><div style={valueStyle}>M{stockValue.toFixed(2)}</div></div>
      </div>

      <div style={{
        background: "linear-gradient(135deg, #2d3748, #4a5568)",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 6px 16px rgba(0,0,0,0.3)"
      }}>
        <strong style={{ fontSize: "20px", fontWeight: "600" }}>Recent Sales</strong>
        <hr style={{ margin: "12px 0", border: "0", borderTop: "1px solid #718096" }}/>
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "left",
          fontSize: "15px"
        }}>
          <thead>
            <tr>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Item</th>
              <th style={thStyle}>Qty</th>
              <th style={thStyle}>Total</th>
            </tr>
          </thead>
          <tbody>
            {sales.map(s=>(
              <tr key={s.id} style={{ borderBottom: "1px solid #4a5568" }}>
                <td style={tdStyle}>{s.date}</td>
                <td style={tdStyle}>{s.productName}</td>
                <td style={tdStyle}>{s.qty}</td>
                <td style={tdStyle}>M{(s.total || s.qty*s.price).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Reusable inline styles
const cardStyle = {
  background: "linear-gradient(135deg, #4a5568, #2d3748)",
  borderRadius: "12px",
  padding: "20px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  textAlign: "center"
};

const labelStyle = {
  fontSize: "16px",
  fontWeight: "600",
  color: "#cbd5e0",
  marginBottom: "10px"
};

const valueStyle = {
  fontSize: "28px",
  fontWeight: "700",
  color: "#f7fafc"
};

const thStyle = {
  padding: "10px",
  borderBottom: "2px solid #718096",
  color: "#e2e8f0",
  fontWeight: "600"
};

const tdStyle = {
  padding: "10px",
  color: "#edf2f7"
};
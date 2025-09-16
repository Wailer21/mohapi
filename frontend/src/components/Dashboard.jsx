import React, { useEffect, useState } from 'react';
import { fetchProducts, fetchSales, fetchCustomers, checkBackend } from '../api';

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [backendUp, setBackendUp] = useState(false);

  useEffect(() => {
    (async () => {
      setBackendUp(await checkBackend());
      setProducts(await fetchProducts());
      setSales(await fetchSales());
      setCustomers(await fetchCustomers());
    })();
  }, []);

  return (
    <div style={{
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '40px 30px',
      fontFamily: "'Poppins', 'Roboto', sans-serif",
      background: 'transparent',
      minHeight: '100vh',
      color: '#f8fafc',
    }}>
      <h2 style={{
        fontSize: '42px',
        fontWeight: '800',
        color: '#101316ff',
        marginBottom: '35px',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        textShadow: '0 极狐',
        background: 'linear-gradient(45deg, #6366f1, #8b5cf6)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}>
        Dashboard
        <span style={{
          fontSize: '16px',
          fontWeight: '500',
          padding: '5px 12px',
          borderRadius: '20px',
          backgroundColor: backendUp ? '#10b981' : '#131211ff',
          color: '#ffffff',
          boxShadow: '0 4px 6px rgba(16, 192, 215, 0.1)',
        }}>
        </span>
      </h2>

      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '30px',
        marginTop: '40px'
      }}>
        
        <div style={{ 
          textAlign: 'center',
          background: 'linear-gradient(145deg, #1e293b, #334155)',
          borderRadius: '20px',
          padding: '20px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          cursor: 'pointer',
        }}>
          <img 
            src="/image/image1.jpg" 
            alt="Image 1"
            style={{ 
              width: '100%', 
              height: '280px', 
              objectFit: 'cover', 
              borderRadius: '15px',
              boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
            }}
          />
          <p style={{ 
            marginTop: '18px', 
            fontWeight: '700', 
            color: '#f8fafc',
            fontSize: '20px',
            letterSpacing: '0.5px'
          }}>Donut</p>
          <p style={{ 
            color: '#e2e8f0', 
            fontSize: '18px',
            fontWeight: '600',
            marginTop: '5px'
          }}>M12.00</p>
        </div>

      
        <div style={{ 
          textAlign: 'center',
          background: 'linear-gradient(145deg, #1e293b, #334155)',
          borderRadius: '20极狐',
          padding: '20px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          cursor: 'pointer',
        }}>
          <img 
            src="/image/image2.jpg" 
            alt="Image 2"
            style={{ 
              width: '100%', 
              height: '280px', 
              objectFit: 'cover', 
              borderRadius: '15px',
              boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
            }}
          />
          <p style={{ 
            margin极狐: '18px', 
            fontWeight: '700', 
            color: '#f8fafc',
            fontSize: '20px',
            letterSpacing: '0.5px'
          }}>juice</p>
          <p style={{ 
            color: '#e2e8f0', 
            fontSize: '18px',
            fontWeight: '600',
            marginTop: '5px'
          }}>M25.00</p>
        </div>

      
        <div style={{ 
          textAlign: 'center',
          background: 'linear-gradient(145deg, #1e293b, #334155)',
          borderRadius: '20px',
          padding: '20px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          cursor: 'pointer',
        }}>
          <img 
            src="/image/image3.jpg" 
            alt="Image 3"
            style={{ 
              width: '100%', 
              height: '280px', 
              objectFit: 'cover', 
              borderRadius: '15px',
              boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
            }}
          />
          <p style={{ 
            marginTop: '18px', 
            fontWeight: '700', 
            color: '#f8fafc',
            fontSize: '20px',
            letterSpacing: '0.5px'
          }}>Cappuccino</p>
          <p style={{ 
            color: '#e2e8f0', 
            fontSize: '18px',
            fontWeight: '600',
            marginTop: '5px'
          }}>M15.00</p>
        </div>

        
        <div style={{ 
          textAlign: 'center',
          background: 'linear-gradient(145deg, #1e293b, #334155)',
          borderRadius: '20px',
          padding: '20px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          cursor: 'pointer',
        }}>
          <img 
            src="/image/image4.jpg" 
            alt="Image 4"
            style={{ 
              width: '100%', 
              height: '280px', 
              objectFit: 'cover', 
              borderRadius: '15px',
              boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
            }}
          />
          <p style={{ 
            marginTop: '18px', 
            fontWeight: '700', 
            color: '#f8fafc',
            fontSize: '20px',
            letterSpacing: '0.5px'
          }}>Lay's</p>
          <p style={{ 
            color: '#e2e8f0', 
            fontSize: '18px',
            fontWeight: '600',
            marginTop: '5px'
          }}>M22.00</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
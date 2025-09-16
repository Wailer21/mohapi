import React, { useEffect, useState } from 'react';
import { fetchProducts, createProduct, updateProduct, deleteProduct } from '../api';
import ProductForm from './ProductForm';

export default function ProductTable() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    (async () => setProducts(await fetchProducts()))();
  }, []);

  const filtered = products.filter(p =>
    [p.name, p.category].join(' ').toLowerCase().includes(query.toLowerCase())
  );

  const handleSave = async (data) => {
    if (data.id) {
      const saved = await updateProduct(data.id, data);
      setProducts(products.map(p => p.id === data.id ? saved : p));
    } else {
      const saved = await createProduct(data);
      setProducts([...products, saved]);
    }
    setEditing(null);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <>
      <style>
        {`
          input::placeholder {
            color: #ffffff;
            opacity: 1;
          }
        `}
      </style>
      <div style={{
        padding: '20px',
        fontFamily: "'Roboto', sans-serif",
        color: '#ffffff',
      }}>
        <h2 style={{
          fontSize: '28px',
          fontWeight: '700',
          marginBottom: '20px',
          textAlign: 'center',
          textTransform: 'uppercase',
          background: 'linear-gradient(135deg, #2d3748, #4a5568)', // Dark gray to light gray
          padding: '10px',
          borderRadius: '12px',
          boxShadow: '0 5px 15px rgba(0, 0, 0, 0.4), 0 0 10px rgba(77, 171, 191, 0.3)', // Teal glow
        }}>Products</h2>
        <div style={{
          background: 'transparent', // Dark gray to light gray
          borderRadius: '20px',
          boxShadow: '0 8px 20px rgba(0, 0, 0, 0.5), 0 0 12px rgba(77, 171, 191, 0.3)', // Teal glow
          padding: '20px',
          marginBottom: '20px',
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '15px',
            flexWrap: 'wrap',
            gap: '15px',
          }}>
            <input
              placeholder="Search products..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              style={{
                padding: '12px',
                fontSize: '16px',
                fontWeight: '500',
                borderRadius: '10px',
                border: '2px solid #4a5568', // Light gray border
                backgroundColor: '#ffffff10',
                color: '#ffffff',
                outline: 'none',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3), 0 0 8px rgba(77, 171, 191, 0.3)', // Teal glow
                transition: 'all 0.3s ease',
                flex: '1',
                minWidth: '200px',
              }}
            />
            <span style={{
              fontSize: '14px',
              fontWeight: '500',
              padding: '6px 10px',
              backgroundColor: '#ffffff10',
              borderRadius: '6px',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
            }}>Total: {filtered.length}</span>
          </div>
          <ProductForm onSave={handleSave} product={editing} />
        </div>
        <div style={{
          background: 'transparent', 
          borderRadius: '20px',
          boxShadow: '0 8px 20px rgba(0, 0, 0, 0.5), 0 0 12px rgba(77, 171, 191, 0.3)', // Teal glow
          padding: '20px',
          overflowX: 'auto',
        }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            color: '#ffffff',
          }}>
            <thead>
              <tr style={{
                backgroundColor: '#2d3748', // Dark gray for header
                borderBottom: '2px solid #4a5568', // Light gray border
              }}>
                <th style={{
                  padding: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  textAlign: 'left',
                }}>Name</th>
                <th style={{
                  padding: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  textAlign: 'left',
                }}>Category</th>
                <th style={{
                  padding: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  textAlign: 'left',
                }}>Price</th>
                <th style={{
                  padding: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  textAlign: 'left',
                }}>Stock</th>
                <th style={{
                  padding: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  textAlign: 'left',
                }}></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} style={{
                  borderBottom: '1px solid #4a5568', // Light gray border
                }}>
                  <td style={{
                    padding: '12px',
                    fontSize: '14px',
                    fontWeight: '500',
                  }}>{p.name}</td>
                  <td style={{
                    padding: '12px',
                    fontSize: '14px',
                    fontWeight: '500',
                    backgroundColor: '#ffffff10',
                    borderRadius: '6px',
                    display: 'inline-block',
                    padding: '4px 8px',
                  }}><span>{p.category}</span></td>
                  <td style={{
                    padding: '12px',
                    fontSize: '14px',
                    fontWeight: '500',
                  }}>M{p.price.toFixed(2)}</td>
                  <td style={{
                    padding: '12px',
                    fontSize: '14px',
                    fontWeight: '500',
                  }}>{p.stock ?? p.quantity ?? 0}</td>
                  <td style={{
                    padding: '12px',
                    display: 'flex',
                    gap: '10px',
                  }}>
                    <button
                      style={{
                        padding: '10px 14px',
                        fontSize: '14px',
                        fontWeight: '600',
                        background: 'linear-gradient(45deg, #2d6b80, #4dabbf)', // Soft teal gradient
                        color: '#ffffff',
                        border: '2px solid #4dabbf', // Teal border
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3), 0 0 8px rgba(77, 171, 191, 0.3)', // Teal glow
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                      }}
                      onClick={() => setEditing(p)}
                    >Edit</button>
                    <button
                      style={{
                        padding: '10px 14px',
                        fontSize: '14px',
                        fontWeight: '600',
                        background: 'linear-gradient(45deg, #2d6b80, #4dabbf)', // Soft teal gradient
                        color: '#ffffff',
                        border: '2px solid #4dabbf', // Teal border
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3), 0 0 8px rgba(77, 171, 191, 0.3)', // Teal glow
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                      }}
                      onClick={() => handleDelete(p.id)}
                    >Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
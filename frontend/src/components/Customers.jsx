import React, { useEffect, useState } from 'react';
import { fetchCustomers, createCustomer } from '../api';

export default function Customers(){
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name:'', email:'' });

  useEffect(()=>{
    (async ()=> setCustomers(await fetchCustomers()))();
  }, []);

  const add = async (e)=>{
    e.preventDefault();
    if(!form.name) return;
    const saved = await createCustomer({ ...form, loyalty: 0 });
    setCustomers([...customers, saved]);
    setForm({ name:'', email:'' });
  };

  return (
    <div>
      <h2 className="page-title">Customers</h2>
      <div className="card">
        <form className="grid cols-3" onSubmit={add}>
          <input className="input" placeholder="Full name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          <input className="input" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
          <button className="button">Add</button>
        </form>
      </div>
      <div className="card">
        <table className="table">
          <thead><tr><th>Name</th><th>Email</th><th>Loyalty</th></tr></thead>
          <tbody>
            {customers.map(c=>(
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.email || '—'}</td>
                <td>{c.loyalty ?? 0} pts</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

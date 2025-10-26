"use client";
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type Cake = { id?: number; name: string; price: number; imageUrl?: string };

type Order = { id: number; customerName: string; total: number; createdAt?: string };

export function AdminPanel() {
  const [cakes, setCakes] = useState<Cake[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [newCake, setNewCake] = useState<Cake>({ name: '', price: 0, imageUrl: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [c, o] = await Promise.all([api.getCakes(), api.getOrders()]);
        setCakes(c); setOrders(o);
      } catch (e: any) {
        setError(e?.message || 'Failed to load admin data');
      } finally { setLoading(false); }
    };
    load();
  }, []);

  const addCake = async () => {
    const created = await api.createCake(newCake);
    setCakes([created, ...cakes]);
    setNewCake({ name: '', price: 0, imageUrl: '' });
  };

  return (
    <div className="row">
      <div style={{ flex: 1 }} className="card">
        <h3>Cakes</h3>
        <div className="row">
          <input className="input" placeholder="Name" value={newCake.name} onChange={(e)=>setNewCake({...newCake, name: e.target.value})} />
          <input className="input" type="number" placeholder="Price" value={newCake.price} onChange={(e)=>setNewCake({...newCake, price: parseFloat(e.target.value) || 0})} />
          <input className="input" placeholder="Image URL" value={newCake.imageUrl} onChange={(e)=>setNewCake({...newCake, imageUrl: e.target.value})} />
          <button className="btn" onClick={addCake}>Add</button>
        </div>
        <ul>
          {cakes.map((c)=> (
            <li key={c.id} style={{ padding: '6px 0', borderBottom: '1px solid #1e1e22' }}>{c.name} — <span className="price">${c.price.toFixed(2)}</span></li>
          ))}
        </ul>
      </div>
      <div style={{ flex: 1 }} className="card">
        <h3>Orders</h3>
        {loading ? <p>Loading…</p> : error ? <p style={{color:'#ff8a80'}}>{error}</p> : (
          <ul>
            {orders.map((o)=> (
              <li key={o.id} style={{ padding: '6px 0', borderBottom: '1px solid #1e1e22' }}>
                #{o.id} — {o.customerName} — <span className="price">${o.total.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

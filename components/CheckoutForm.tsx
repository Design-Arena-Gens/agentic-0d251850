"use client";
import { useState } from 'react';
import { useCartStore } from '@/store/cart';
import { api } from '@/lib/api';

export function CheckoutForm() {
  const { items, clear, totalPrice } = useCartStore();
  const [status, setStatus] = useState<'idle'|'submitting'|'success'|'error'>('idle');
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', address: '' });

  const submit = async () => {
    setStatus('submitting');
    setError('');
    try {
      const order = {
        customerName: form.name,
        customerEmail: form.email,
        shippingAddress: form.address,
        items: items.map(i => ({
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          customizations: i.customizations
        })),
        total: totalPrice()
      };
      await api.createOrder(order);
      clear();
      setStatus('success');
    } catch (e: any) {
      setStatus('error');
      setError(e?.message || 'Failed to place order');
    }
  };

  return (
    <div className="card">
      {status === 'success' ? (
        <div>
          <h3>Thank you! 🎉</h3>
          <p>Your order has been placed successfully.</p>
          <a className="btn" href="/">Back to Home</a>
        </div>
      ) : (
        <div>
          <div className="row">
            <div style={{ flex: 1 }}>
              <label className="label">Full Name</label>
              <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div style={{ flex: 1 }}>
              <label className="label">Email</label>
              <input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>
          <label className="label">Address</label>
          <textarea className="input" rows={3} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          {error && <p style={{ color: '#ff8a80' }}>{error}</p>}
          <button className="btn" onClick={submit} disabled={status==='submitting'}>
            {status==='submitting' ? 'Placing order…' : 'Place order'}
          </button>
        </div>
      )}
    </div>
  );
}

"use client";
import { useCartStore } from '@/store/cart';

export function Cart() {
  const { items, removeItem, clear, totalPrice } = useCartStore();

  if (items.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div className="card">
      {items.map((item) => (
        <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #1e1e22' }}>
          <div>
            <div style={{ fontWeight: 600 }}>{item.name}</div>
            {item.customizations?.message && (
              <div style={{ color: '#9aa3b2', fontSize: 12 }}>Message: {item.customizations.message}</div>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="price">${(item.price * item.quantity).toFixed(2)}</div>
            <button className="btn secondary" onClick={() => removeItem(item.id)}>Remove</button>
          </div>
        </div>
      ))}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
        <div style={{ fontWeight: 600 }}>Total: <span className="price">${totalPrice().toFixed(2)}</span></div>
        <a className="btn" href="/checkout">Checkout</a>
      </div>
      <div style={{ marginTop: 8 }}>
        <button className="btn secondary" onClick={clear}>Clear cart</button>
      </div>
    </div>
  );
}

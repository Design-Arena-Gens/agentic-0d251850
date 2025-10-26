"use client";
import { useState } from 'react';
import { useCartStore } from '@/store/cart';

type BaseCake = { id: number; name: string; price: number; image: string };

export function CakeCustomizer({ baseCake }: { baseCake: BaseCake }) {
  const addToCart = useCartStore((s) => s.addItem);
  const [size, setSize] = useState<'6"' | '8"' | '10"'>('6"');
  const [flavor, setFlavor] = useState('Classic');
  const [message, setMessage] = useState('');

  const sizePrice = size === '6"' ? 0 : size === '8"' ? 6 : 12;
  const total = baseCake.price + sizePrice;

  const handleAdd = () => {
    addToCart({
      id: `${baseCake.id}-${size}-${flavor}-${message}`,
      name: `${baseCake.name} (${size}, ${flavor})`,
      price: parseFloat(total.toFixed(2)),
      quantity: 1,
      customizations: { size, flavor, message, baseId: baseCake.id }
    });
  };

  return (
    <div>
      <label className="label">Size</label>
      <select value={size} onChange={(e) => setSize(e.target.value as any)}>
        <option value='6"'>6" (serves 6-8)</option>
        <option value='8"'>8" (+$6)</option>
        <option value='10"'>10" (+$12)</option>
      </select>

      <div className="row">
        <div style={{ flex: 1 }}>
          <label className="label">Flavor</label>
          <input className="input" value={flavor} onChange={(e) => setFlavor(e.target.value)} placeholder="Chocolate, Vanilla, Strawberry..." />
        </div>
        <div style={{ flex: 1 }}>
          <label className="label">Message (optional)</label>
          <input className="input" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Happy Birthday!" />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
        <div className="price">Total: ${total.toFixed(2)}</div>
        <button className="btn" onClick={handleAdd}>Add to cart</button>
      </div>
    </div>
  );
}

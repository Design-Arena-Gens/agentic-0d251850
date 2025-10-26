import Image from 'next/image';
import { CakeCustomizer } from '@/components/CakeCustomizer';
import { useCartStore } from '@/store/cart';

const sampleCakes = [
  { id: 1, name: 'Chocolate Truffle', price: 24.99, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=800&auto=format&fit=crop' },
  { id: 2, name: 'Red Velvet', price: 26.99, image: 'https://images.unsplash.com/photo-1541781286675-09cec5f3c148?q=80&w=800&auto=format&fit=crop' },
  { id: 3, name: 'Vanilla Dream', price: 19.99, image: 'https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=800&auto=format&fit=crop' },
  { id: 4, name: 'Fruit Fiesta', price: 29.99, image: 'https://images.unsplash.com/photo-1542826438-64f58a1bbacf?q=80&w=800&auto=format&fit=crop' }
];

export default function CakesPage() {
  // This is a Server Component; use a Client Component for interactions below
  return (
    <section>
      <h1>Cakes</h1>
      <p>Pick a cake or customize your own.</p>
      <div className="grid" style={{ marginTop: 16 }}>
        {sampleCakes.map((cake) => (
          <div key={cake.id} className="card">
            <Image src={cake.image} alt={cake.name} width={600} height={400} style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 8 }} />
            <h3>{cake.name}</h3>
            <div className="price">${cake.price.toFixed(2)}</div>
            <div style={{ marginTop: 12 }}>
              <CakeCustomizer baseCake={cake} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

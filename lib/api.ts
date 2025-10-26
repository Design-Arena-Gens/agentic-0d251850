const BASE = process.env.NEXT_PUBLIC_API_URL?.trim() || '';

async function request(path: string, init?: RequestInit) {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    cache: 'no-store'
  });
  if (!res.ok) {
    const text = await res.text().catch(()=>'');
    throw new Error(text || `Request failed: ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  async getCakes() {
    // Fallback sample data when no backend URL configured
    if (!BASE) {
      return [
        { id: 1, name: 'Chocolate Truffle', price: 24.99 },
        { id: 2, name: 'Red Velvet', price: 26.99 }
      ];
    }
    return request('/api/cakes');
  },
  async createCake(cake: { name: string; price: number; imageUrl?: string }) {
    if (!BASE) {
      return { id: Math.floor(Math.random()*10000), ...cake };
    }
    return request('/api/cakes', { method: 'POST', body: JSON.stringify(cake) });
  },
  async getOrders() {
    if (!BASE) {
      return [
        { id: 101, customerName: 'Alice', total: 49.98 },
        { id: 102, customerName: 'Bob', total: 26.99 }
      ];
    }
    return request('/api/orders');
  },
  async createOrder(order: any) {
    if (!BASE) {
      return { id: Math.floor(Math.random()*10000), ...order };
    }
    return request('/api/orders', { method: 'POST', body: JSON.stringify(order) });
  }
};

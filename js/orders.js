import { storage } from './utils.js';

const KEY = 'kran_orders';

export function getOrders(userId) {
  return storage.get(KEY, [])
    .filter(o => o.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function createOrder({ userId, user, delivery, lines, subtotal, deliveryFee, total, address, comment }) {
  const all = storage.get(KEY, []);
  const order = {
    id: 'ord_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5).toUpperCase(),
    userId,
    name: user?.name || '',
    email: user?.email || '',
    delivery,
    address,
    comment,
    lines: lines.map(l => ({
      beerId: l.beer.id,
      name: l.beer.name,
      volume: l.volume,
      qty: l.qty,
      pricePerLiter: l.beer.pricePerLiter,
      lineTotal: l.lineTotal
    })),
    subtotal,
    deliveryFee,
    total,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  all.push(order);
  storage.set(KEY, all);
  return order;
}

export function cancelOrder(orderId) {
  const all = storage.get(KEY, []);
  const idx = all.findIndex(o => o.id === orderId);
  if (idx === -1) return false;
  all[idx].status = 'cancelled';
  storage.set(KEY, all);
  return true;
}

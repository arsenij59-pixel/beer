import { storage } from './utils.js';
import { BEERS } from './data.js';

const KEY = 'kran_cart';

export function getCart() {
  return storage.get(KEY, []);
}

function saveCart(cart) {
  storage.set(KEY, cart);
}

export function addToCart(beerId, volume = 1, qty = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.beerId === beerId && item.volume === volume);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ beerId, volume, qty });
  }
  saveCart(cart);
  return cart;
}

export function updateQty(beerId, volume, qty) {
  const cart = getCart();
  const item = cart.find(i => i.beerId === beerId && i.volume === volume);
  if (!item) return cart;
  if (qty <= 0) return removeFromCart(beerId, volume);
  item.qty = qty;
  saveCart(cart);
  return cart;
}

export function removeFromCart(beerId, volume) {
  const cart = getCart().filter(i => !(i.beerId === beerId && i.volume === volume));
  saveCart(cart);
  return cart;
}

export function clearCart() {
  saveCart([]);
}

export function getCartLines() {
  return getCart()
    .map(item => {
      const beer = BEERS.find(b => b.id === item.beerId);
      if (!beer) return null;
      const lineTotal = beer.pricePerLiter * item.volume * item.qty;
      return { ...item, beer, lineTotal };
    })
    .filter(Boolean);
}

export function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

export function getSubtotal() {
  return getCartLines().reduce((sum, line) => sum + line.lineTotal, 0);
}

export const DELIVERY_FEE = 7.00;
export const FREE_DELIVERY_FROM = 50.00;

export function getDeliveryFee(subtotal) {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
}

export function getCartTotal(method = 'delivery') {
  const subtotal = getSubtotal();
  const delivery = method === 'delivery' ? getDeliveryFee(subtotal) : 0;
  return { subtotal, delivery, total: subtotal + delivery };
}

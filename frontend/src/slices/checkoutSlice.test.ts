import checkoutReducer, { addToCart, removeFromCart, clearCart, setTransaction, CheckoutItem, Transaction } from './checkoutSlice';

describe('checkoutSlice', () => {
  const item: CheckoutItem = { productId: '1', quantity: 1 };

  it('should handle initial state', () => {
    const state = checkoutReducer(undefined, { type: 'unknown' });
    expect(state.cart).toEqual([]);
    expect(state.transaction).toBeNull();
  });

  it('should add a product to cart', () => {
    const state = checkoutReducer(undefined, addToCart(item));
    expect(state.cart).toEqual([item]);
  });

  it('should increment quantity for existing product', () => {
    const initial = { cart: [{ productId: '1', quantity: 1 }], transaction: null };
    const state = checkoutReducer(initial, addToCart(item));
    expect(state.cart[0].quantity).toBe(2);
  });

  it('should remove a product from cart', () => {
    const initial = { cart: [item], transaction: null };
    const state = checkoutReducer(initial, removeFromCart('1'));
    expect(state.cart).toEqual([]);
  });

  it('should clear the cart', () => {
    const state = checkoutReducer({ cart: [item], transaction: null }, clearCart());
    expect(state.cart).toEqual([]);
  });

  it('should set a transaction', () => {
    const transaction: Transaction = {
      orderId: 'ORD-1',
      items: [item],
      total: 10,
      paymentMethod: 'card',
      status: 'success',
      timestamp: '2026-01-01T00:00:00Z',
    };
    const state = checkoutReducer(undefined, setTransaction(transaction));
    expect(state.transaction).toEqual(transaction);
  });
});

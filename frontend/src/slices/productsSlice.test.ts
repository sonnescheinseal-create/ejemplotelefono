import productsReducer, { fetchProducts, Product } from './productsSlice';

describe('productsSlice', () => {
  it('should handle initial state', () => {
    expect(productsReducer(undefined, { type: 'unknown' })).toEqual({ items: [], loading: false, error: null });
  });

  it('should set loading state during fetch', () => {
    const state = productsReducer(undefined, fetchProducts.pending('', undefined));
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('should populate products on success', () => {
    const products: Product[] = [{ id: '1', name: 'Test', description: 'Test', price: 10, imageUrl: '', stock: 5 }];
    const state = productsReducer(undefined, fetchProducts.fulfilled(products, '', undefined));
    expect(state.items).toEqual(products);
    expect(state.loading).toBe(false);
  });

  it('should set error when rejected', () => {
    const state = productsReducer(undefined, fetchProducts.rejected(null, '', undefined));
    expect(state.loading).toBe(false);
    expect(state.error).toBe('Failed to load products');
  });
});

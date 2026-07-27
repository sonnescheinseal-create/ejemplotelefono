import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, Product } from '../slices/productsSlice';
import { addToCart, CheckoutItem } from '../slices/checkoutSlice';
import { RootState, AppDispatch } from '../store';
import PaymentModal from '../components/PaymentModal';

export default function HomePage() {
  const dispatch = useDispatch<AppDispatch>();
  const productsState = useSelector((state: RootState) => state.products);
  const checkoutState = useSelector((state: RootState) => state.checkout);
  const [showMessage, setShowMessage] = useState('');
  const [paymentProduct, setPaymentProduct] = useState<Product | null>(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const cartCount = useMemo(() => checkoutState.cart.reduce((sum, item) => sum + item.quantity, 0), [checkoutState.cart]);

  const handleAdd = (productId: string) => {
    dispatch(addToCart({ productId, quantity: 1 }));
    setShowMessage('Producto agregado al carrito');
    setTimeout(() => setShowMessage(''), 1500);
  };

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <h2>Productos</h2>
          <div className="subtitle">Catálogo ampliado: {productsState.items.length} productos disponibles</div>
        </div>
        <span className="badge">Carrito: {cartCount}</span>
      </div>

      {productsState.loading && <div className="status">Cargando productos...</div>}
      {productsState.error && <div className="status status-error">{productsState.error}</div>}

      <div className="cards">
        {productsState.items.map((product) => (
          <article key={product.id} className="product-card">
            <img src={product.imageUrl} alt={product.name} />
            <div className="product-details">
              <div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
              <div className="product-footer">
                <span>${product.price.toFixed(2)}</span>
                <div>
                  <button type="button" onClick={() => handleAdd(product.id)}>
                    Agregar
                  </button>
                  <button type="button" onClick={() => setPaymentProduct(product)}>
                    Pagar con tarjeta
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {showMessage && <div className="toast">{showMessage}</div>}
      {paymentProduct && (
        <PaymentModal
          productId={paymentProduct.id}
          productName={paymentProduct.name}
          price={paymentProduct.price}
          onClose={() => setPaymentProduct(null)}
        />
      )}
    </div>
  );
}

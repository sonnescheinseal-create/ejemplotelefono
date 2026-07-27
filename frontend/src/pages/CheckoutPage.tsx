import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, removeFromCart, setTransaction, Transaction } from '../slices/checkoutSlice';
import { RootState, AppDispatch } from '../store';

export default function CheckoutPage() {
  const dispatch = useDispatch<AppDispatch>();
  const checkoutState = useSelector((state: RootState) => state.checkout);
  const productsState = useSelector((state: RootState) => state.products);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [paymentEmail, setPaymentEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const cartItems = useMemo(
    () =>
      checkoutState.cart.map((item) => {
        const product = productsState.items.find((product) => product.id === item.productId);
        return { item, product };
      }),
    [checkoutState.cart, productsState.items],
  );

  const subtotal = useMemo(() => cartItems.reduce((sum, entry) => sum + (entry.product?.price ?? 0) * entry.item.quantity, 0), [cartItems]);

  const handleRemove = (productId: string) => {
    dispatch(removeFromCart(productId));
  };

  const handleCheckout = async () => {
    if (!paymentEmail) {
      setStatusMessage('Ingresa un email para el recibo.');
      return;
    }

    const payload = {
      items: cartItems.map((entry) => ({ productId: entry.item.productId, quantity: entry.item.quantity })),
      total: subtotal,
      paymentMethod,
      email: paymentEmail,
    };

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error('Payment failed');
      const data = await response.json();
      const transaction: Transaction = {
        orderId: data.orderId,
        items: payload.items,
        total: payload.total,
        paymentMethod: payload.paymentMethod,
        status: data.status,
        timestamp: data.timestamp,
      };
      dispatch(setTransaction(transaction));
      dispatch(clearCart());
      setStatusMessage('Pago exitoso! Orden ' + transaction.orderId);
    } catch (error) {
      setStatusMessage('Error en el pago.');
    }
  };

  return (
    <div className="page-shell">
      <div className="page-header">
        <h2>Checkout</h2>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-state">No hay productos en el carrito.</div>
      ) : (
        <div className="card-list">
          {cartItems.map((entry) => (
            <div key={entry.item.productId} className="cart-item">
              <div>
                <strong>{entry.product?.name}</strong>
                <div>Cantidad: {entry.item.quantity}</div>
              </div>
              <button type="button" onClick={() => handleRemove(entry.item.productId)}>
                Eliminar
              </button>
            </div>
          ))}

          <div className="cart-summary">
            <span>Total</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>

          <label>
            Email del recibo
            <input value={paymentEmail} onChange={(e) => setPaymentEmail(e.target.value)} type="email" placeholder="correo@example.com" />
          </label>

          <label>
            Método de pago
            <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
              <option value="card">Tarjeta</option>
              <option value="wallet">Wallet</option>
            </select>
          </label>

          <button type="button" className="action-button" onClick={handleCheckout} disabled={cartItems.length === 0}>
            Pagar ${subtotal.toFixed(2)}
          </button>
        </div>
      )}

      {statusMessage && <div className="status status-info">{statusMessage}</div>}

      {checkoutState.transaction && (
        <div className="transaction-card">
          <div>Última transacción</div>
          <div>Orden: {checkoutState.transaction.orderId}</div>
          <div>Estado: {checkoutState.transaction.status}</div>
          <div>Monto: ${checkoutState.transaction.total.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
}

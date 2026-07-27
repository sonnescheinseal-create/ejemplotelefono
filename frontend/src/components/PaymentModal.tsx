import React, { useState } from 'react';

interface Props {
  productId: string;
  productName: string;
  price: number;
  onClose: () => void;
}

function luhnCheck(cardNumber: string) {
  const s = cardNumber.replace(/\D/g, '');
  let sum = 0;
  let toggle = false;
  for (let i = s.length - 1; i >= 0; i--) {
    let d = parseInt(s[i], 10);
    if (toggle) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    toggle = !toggle;
  }
  return sum % 10 === 0;
}

export default function PaymentModal({ productId, productName, price, onClose }: Props) {
  const [card, setCard] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const total = price + 1.5 + 5.0;

  const detectBrand = (num: string) => {
    if (/^4/.test(num)) return 'VISA';
    if (/^5[1-5]/.test(num)) return 'MASTERCARD';
    return 'CARD';
  };

  const handlePay = async () => {
    if (!luhnCheck(card)) {
      setStatus('Número de tarjeta inválido');
      return;
    }
    if (!name || !address || !email) {
      setStatus('Complete los datos de envío');
      return;
    }
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity: 1, deliveryName: name, deliveryAddress: address, deliveryEmail: email }),
      });
      if (!res.ok) throw new Error('Error creando la transacción');
      const tx = await res.json();

      const payRes = await fetch(`/api/transactions/${tx.id}/pay`, { method: 'POST' });
      if (!payRes.ok) throw new Error('Error al procesar el pago');
      const payResult = await payRes.json();

      let nextStatus = '';
      if (payResult.status === 'SUCCESS') {
        nextStatus = 'Pago aprobado';
      } else if (payResult.status === 'PROCESSING') {
        nextStatus = 'Pago en proceso';
      } else {
        nextStatus = 'Pago fallido';
      }

      if (payResult.attemptedWompi === false) {
        nextStatus += ' — No se configuró Wompi, pago simulado localmente.';
      } else {
        nextStatus += ' — Se intentó conectar a Wompi.';
      }

      if (payResult.message) {
        setStatus(`${nextStatus} ${payResult.message}`);
      } else {
        setStatus(nextStatus);
      }
    } catch (err) {
      setStatus('Error en el pago. No se pudo conectar al backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <button className="modal-close" onClick={onClose}>
          ×
        </button>
        <h3>Pagar {productName}</h3>
        <div>Precio: ${price.toFixed(2)}</div>
        <div>Total: ${total.toFixed(2)}</div>
        <div className="form-row">
          <label>Tarjeta</label>
          <input value={card} onChange={(e) => setCard(e.target.value)} placeholder="4111 1111 1111 1111" />
          <small>{detectBrand(card.replace(/\s/g, ''))}</small>
        </div>
        <div className="form-row">
          <label>Nombre para envío</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Dirección</label>
          <input value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="modal-actions">
          <button onClick={handlePay} disabled={loading}>
            {loading ? 'Procesando...' : 'Pagar'}
          </button>
        </div>
        {status && <div className="status">{status}</div>}
      </div>
    </div>
  );
}

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CheckoutItem {
  productId: string;
  quantity: number;
}

export interface Transaction {
  orderId: string;
  items: CheckoutItem[];
  total: number;
  paymentMethod: string;
  status: 'success' | 'failed';
  timestamp: string;
}

interface CheckoutState {
  cart: CheckoutItem[];
  transaction: Transaction | null;
}

const persisted = localStorage.getItem('checkoutTransaction');
const initialTransaction: Transaction | null = persisted ? JSON.parse(persisted) : null;

const initialState: CheckoutState = {
  cart: [],
  transaction: initialTransaction,
};

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<CheckoutItem>) {
      const existing = state.cart.find((item) => item.productId === action.payload.productId);
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.cart.push(action.payload);
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.cart = state.cart.filter((item) => item.productId !== action.payload);
    },
    clearCart(state) {
      state.cart = [];
    },
    setTransaction(state, action: PayloadAction<Transaction>) {
      state.transaction = action.payload;
      localStorage.setItem('checkoutTransaction', JSON.stringify(action.payload));
    },
  },
});

export const { addToCart, removeFromCart, clearCart, setTransaction } = checkoutSlice.actions;
export default checkoutSlice.reducer;

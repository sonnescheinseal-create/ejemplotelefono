import { act, fireEvent, render, screen } from '@testing-library/react';
import axios from 'axios';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import HomePage from './pages/HomePage';
import CheckoutPage from './pages/CheckoutPage';
import productsReducer, { Product } from './slices/productsSlice';
import checkoutReducer from './slices/checkoutSlice';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

const renderWithStore = (
  ui: React.ReactElement,
  {
    preloadedState,
  }: {
    preloadedState?: Record<string, any>;
  } = {},
) => {
  const store = configureStore({
    reducer: {
      products: productsReducer,
      checkout: checkoutReducer,
    },
    preloadedState,
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>{ui}</MemoryRouter>
    </Provider>,
  );
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace NodeJS {
    interface Global {
      fetch: jest.Mock;
    }
  }
}

beforeEach(() => {
  mockedAxios.get.mockResolvedValue({
    data: [
      {
        id: '1',
        name: 'Wireless Speaker',
        description: 'Quality audio for any room.',
        price: 49.99,
        imageUrl: 'https://example.com/speaker.jpg',
        stock: 5,
      },
    ],
  });

  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ orderId: 'ORD-123', status: 'success', timestamp: '2026-01-01T00:00:00Z' }),
  } as unknown as Response);
});

afterEach(() => {
  jest.resetAllMocks();
});

test('renders header and navigation links', async () => {
  await act(async () => {
    renderWithStore(<App />);
  });
  expect(screen.getByRole('heading', { name: /Mobile Shop/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Productos/i })).toBeInTheDocument();
});

test('HomePage loads products and updates cart count', async () => {
  await act(async () => {
    renderWithStore(<HomePage />);
  });
  await screen.findByText('Wireless Speaker');
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: /Agregar/i }));
  });
  expect(screen.getByText(/Carrito: 1/i)).toBeInTheDocument();
});

test('CheckoutPage renders cart items and processes payment', async () => {
  const product: Product = {
    id: '1',
    name: 'Wireless Speaker',
    description: 'Quality audio for any room.',
    price: 49.99,
    imageUrl: 'https://example.com/speaker.jpg',
    stock: 5,
  };

  await act(async () => {
    renderWithStore(<CheckoutPage />, {
      preloadedState: {
        products: { items: [product], loading: false, error: null },
        checkout: { cart: [{ productId: '1', quantity: 1 }], transaction: null },
      },
    });
  });

  expect(screen.getByText(/Cantidad: 1/i)).toBeInTheDocument();
  expect(screen.getByText(/Total/i)).toBeInTheDocument();

  const email = screen.getByPlaceholderText('correo@example.com');
  await act(async () => {
    fireEvent.change(email, { target: { value: 'test@example.com' } });
  });

  const payButton = screen.getByRole('button', { name: /Pagar/i });
  expect(payButton).toBeEnabled();
  await act(async () => {
    fireEvent.click(payButton);
  });
  await screen.findByText(/Pago exitoso!/i);
});

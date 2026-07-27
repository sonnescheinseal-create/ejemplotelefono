import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Mobile Shop</h1>
          <p>Compra rápido y seguro desde mobile.</p>
        </div>
        <nav className="nav-links">
          <Link to="/" className="nav-link">
            Productos
          </Link>
          <Link to="/checkout" className="nav-link">
            Checkout
          </Link>
        </nav>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

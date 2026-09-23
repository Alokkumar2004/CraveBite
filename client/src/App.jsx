// client/src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import FoodDetails from './pages/FoodDetails';
import Auth from './pages/Auth';
import Cart from './pages/Cart';
import MyOrders from './pages/MyOrders';
import Profile from './pages/Profile'; // <-- 1. Import Profile page
import Admin from './pages/Admin';     // <-- 2. Import Admin page
import './index.css';
import Offers from './pages/Offers';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Toaster 
            position="bottom-right" 
            toastOptions={{
              style: {
                background: 'var(--bg-card)',
                color: 'var(--text-main)',
                border: '1px solid var(--border-color)',
              },
              success: { iconTheme: { primary: 'var(--primary-color)', secondary: 'white' } },
            }} 
          />
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="food/:id" element={<FoodDetails />} />
              <Route path="login" element={<Auth />} />
              <Route path="cart" element={<Cart />} />
              <Route path="orders" element={<MyOrders />} />
              <Route path="profile" element={<Profile />} /> {/* <-- 3. Add Profile route */}
              <Route path="admin" element={<Admin />} />       {/* <-- 4. Add Admin route */}
              <Route path="/offers" element={<Offers />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;

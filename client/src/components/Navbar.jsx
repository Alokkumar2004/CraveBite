// client/src/components/Navbar.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Menu, LogOut, Shield, UserCircle, X, Home } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Mobile menu state

  const handleLogout = async () => {
    await logout();
    setIsMenuOpen(false);
    navigate('/login');
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          Crave<span className="logo-secondary">Bite</span>
        </Link>

        {/* Dynamic class added for mobile toggle */}
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          
          {/* New Home Button */}
          <Link to="/" className="nav-item" onClick={closeMenu}>
            <Home size={18} /> Home
          </Link>
          
          <Link to="/offers" className="nav-item" onClick={closeMenu}>Offers</Link>
          
          {user ? (
            <>
              <span className="nav-item text-primary" style={{ color: 'var(--primary-color)' }}>
                Hi, {user.name.split(' ')[0]}
              </span>
              <Link to="/orders" className="nav-item" onClick={closeMenu}>Orders</Link>
              
              {/* Profile Navigation Link */}
              <Link to="/profile" className="nav-item" onClick={closeMenu}>
                <UserCircle size={18} /> Profile
              </Link>
              
              {/* Conditional Admin Panel Link (Only shows if user.role === 'admin') */}
              {user.role === 'admin' && (
                <Link to="/admin" className="nav-item" style={{ color: '#f59e0b' }} onClick={closeMenu}>
                  <Shield size={18} /> Admin
                </Link>
              )}

              <button onClick={handleLogout} className="nav-item" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-item" onClick={closeMenu}>
              <User size={18} /> Sign In
            </Link>
          )}

          <Link to="/cart" className="nav-item cart-icon-wrapper" onClick={closeMenu}>
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>

        {/* Mobile menu toggle button */}
        <button className="menu-btn" onClick={toggleMenu}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
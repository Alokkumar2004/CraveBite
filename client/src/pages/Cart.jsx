// client/src/pages/Cart.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Trash2, ShoppingBag, MapPin, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { createOrder } from '../services/api';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [address, setAddress] = useState({
    roadName: '', area: '', landmark: '', district: '', pincode: '', mobileNumber: ''
  });

  const [promoCode, setPromoCode] = useState(localStorage.getItem('appliedPromo') || '');
  const [discount, setDiscount] = useState(0);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.05;
  const deliveryFee = subtotal > 500 ? 0 : 40;

  // Auto-validate promo code when cart or promo code changes
  useEffect(() => {
    if (promoCode) {
      handleApplyPromo(promoCode, true);
    }
  }, [subtotal]);

  const handleApplyPromo = (codeToApply, silent = false) => {
    const code = (codeToApply || promoCode).toUpperCase().trim();
    if (code === 'CRAVE50' && subtotal >= 300) {
      setDiscount(50);
      localStorage.setItem('appliedPromo', 'CRAVE50');
      if (!silent) toast.success('Promo code CRAVE50 applied successfully!');
    } else if (code === 'WELCOME20' && subtotal >= 150) {
      setDiscount(Math.floor(subtotal * 0.20));
      localStorage.setItem('appliedPromo', 'WELCOME20');
      if (!silent) toast.success('Promo code WELCOME20 applied!');
    } else if (code === 'SUPER100' && subtotal >= 600) {
      setDiscount(100);
      localStorage.setItem('appliedPromo', 'SUPER100');
      if (!silent) toast.success('Promo code SUPER100 applied!');
    } else if (code === 'FREEDEL' && subtotal >= 200) {
      setDiscount(40);
      localStorage.setItem('appliedPromo', 'FREEDEL');
      if (!silent) toast.success('Free Delivery code applied!');
    } else {
      if (!silent) toast.error('Invalid code or minimum order requirement not met.');
      if (!silent) {
        setDiscount(0);
        localStorage.removeItem('appliedPromo');
      }
    }
  };

  const total = Math.max(0, subtotal + tax + deliveryFee - discount);

  const isAddressComplete = Object.entries(address).every(([key, val]) => key === 'landmark' || val.trim() !== '');

  const handleCheckout = async () => {
    if (!isAddressComplete) return toast.error('Please complete your delivery address.');
    
    setIsSubmitting(true);
    try {
      await createOrder({ 
        items: cartItems.map(item => ({ food: item._id, name: item.name, quantity: item.quantity, price: item.price, image: item.image })), 
        totalAmount: total,
        deliveryDetails: address
      });
      clearCart();
      localStorage.removeItem('appliedPromo');
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (error) {
      toast.error('Checkout failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <div className="cart-empty">
          <ShoppingBag size={64} style={{ margin: '0 auto 1rem', opacity: 0.5, color: 'var(--text-light)' }} />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any delicious food yet.</p>
          <button onClick={() => navigate('/')} className="checkout-btn" style={{ width: 'auto', padding: '0.75rem 2.5rem' }}>Browse Menu</button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      
      {/* LEFT COLUMN: Cart Items */}
      <div className="cart-items-section">
        <h1 style={{ color: 'var(--text-main)', fontSize: '2rem', margin: '0 0 1rem 0' }}>Your Cart</h1>
        {cartItems.map((item) => (
          <div key={item._id} className="cart-item">
            <img src={item.image} alt={item.name} className="cart-item-img" />
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p style={{ color: 'var(--text-light)', margin: '0.25rem 0', fontSize: '0.9rem' }}>₹{item.price} x {item.quantity}</p>
              <p className="cart-item-price">₹{item.price * item.quantity}</p>
            </div>
            <button onClick={() => removeFromCart(item._id)} className="remove-btn">
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>

      {/* RIGHT COLUMN: Checkout Section */}
      <div className="checkout-section">
        
        {/* Delivery Details */}
        <div className="checkout-box">
          <h3><MapPin size={20} /> Delivery Details</h3>
          <div className="delivery-form-grid">
            <input placeholder="Mobile Number" type="tel" className="auth-input" value={address.mobileNumber} onChange={e => setAddress({...address, mobileNumber: e.target.value})} />
            <input placeholder="Road Name / Street" className="auth-input" value={address.roadName} onChange={e => setAddress({...address, roadName: e.target.value})} />
            <input placeholder="Area / Locality" className="auth-input" value={address.area} onChange={e => setAddress({...address, area: e.target.value})} />
            <input placeholder="Local Landmark (Optional)" className="auth-input" value={address.landmark} onChange={e => setAddress({...address, landmark: e.target.value})} />
            <div className="delivery-form-row">
              <input placeholder="District / City" className="auth-input" value={address.district} onChange={e => setAddress({...address, district: e.target.value})} />
              <input placeholder="Pincode" className="auth-input" value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} />
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="checkout-box cart-summary">
          <h3>Order Summary</h3>
          
          {/* Promo Code Input Box */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Tag size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
              <input 
                placeholder="Promo Code" 
                value={promoCode} 
                onChange={e => setDescriptionAndPromo(e.target.value, setPromoCode)} 
                className="auth-input" 
                style={{ margin: 0, paddingLeft: '2.5rem', textTransform: 'uppercase' }} 
              />
            </div>
            <button onClick={() => handleApplyPromo()} style={{ background: 'var(--bg-main)', border: '1px solid var(--border-color)', color: 'var(--text-main)', padding: '0 1.25rem', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Apply</button>
          </div>

          <div className="summary-row"><span>Subtotal</span><span>₹{subtotal}</span></div>
          <div className="summary-row"><span>Tax (5%)</span><span>₹{tax.toFixed(0)}</span></div>
          <div className="summary-row"><span>Delivery Fee</span><span>{deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}</span></div>
          
          {discount > 0 && (
            <div className="summary-row" style={{ color: '#10b981', fontWeight: 'bold' }}>
              <span>Discount Applied</span><span>-₹{discount}</span>
            </div>
          )}

          <div className="summary-total"><span>Total</span><span>₹{total.toFixed(0)}</span></div>
          
          <button onClick={handleCheckout} disabled={!isAddressComplete || isSubmitting} className="checkout-btn">
            {isSubmitting ? 'Processing...' : 'Place Order'}
          </button>
        </div>

      </div>
    </div>
  );
};

// Helper updater function for promo code input
const setDescriptionAndPromo = (val, setter) => {
  setter(val);
  if (!val.trim()) localStorage.removeItem('appliedPromo');
};

export default Cart;
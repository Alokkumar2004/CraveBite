// client/src/pages/Offers.jsx
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Tag, Sparkles, ArrowRight } from 'lucide-react';

const availableOffers = [
  { code: 'CRAVE50', discount: 50, minOrder: 300, desc: 'Get flat ₹50 OFF on orders above ₹300' },
  { code: 'WELCOME20', discount: 20, minOrder: 150, desc: '20% OFF on your first food order' },
  { code: 'SUPER100', discount: 100, minOrder: 600, desc: 'Save flat ₹100 on grand feasts above ₹600' },
  { code: 'FREEDEL', discount: 40, minOrder: 200, desc: 'Free Delivery (₹40 OFF) on orders above ₹200' }
];

const Offers = () => {
  const navigate = useNavigate();

  const handleApplyOffer = (code) => {
    localStorage.setItem('appliedPromo', code);
    toast.success(`Promo code ${code} applied! Redirecting to cart...`);
    navigate('/cart');
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '3rem auto', padding: '0 1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
          <Sparkles style={{ display: 'inline', marginRight: '8px', color: 'var(--primary-color)' }} />
          Special Food Offers
        </h1>
        <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>Pick an offer to save big on your next meal!</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {availableOffers.map((offer) => (
          <div key={offer.code} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', position: 'relative', overflow: 'hidden' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--primary-color)', padding: '0.4rem 0.8rem', borderRadius: '8px', fontWeight: 'bold', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Tag size={16} /> {offer.code}
                </span>
                <span style={{ fontWeight: '800', fontSize: '1.25rem', color: 'var(--text-main)' }}>₹{offer.discount} OFF</span>
              </div>
              <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>{offer.desc}</p>
              <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>Min order value: ₹{offer.minOrder}</p>
            </div>

            <button 
              onClick={() => handleApplyOffer(offer.code)} 
              style={{ marginTop: '2rem', background: 'linear-gradient(135deg, var(--primary-color), #f97316)', color: 'white', border: 'none', padding: '0.75rem', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', transition: 'transform 0.2s' }}
            >
              Apply Offer <ArrowRight size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offers;
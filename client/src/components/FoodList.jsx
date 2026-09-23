// client/src/components/FoodList.jsx
import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import FoodCard from './FoodCard';
import { fetchCustomFoods } from '../services/api';
import './FoodList.css';

const categories = ['All', 'Veg', 'Non-Veg', 'Pizza', 'Burger', 'Desserts', 'Beverages', 'Pasta'];

const FoodList = () => {
  const [foods, setFoods] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Debounced Search Effect
  useEffect(() => {
    const timer = setTimeout(() => {
      loadFoods();
    }, 400); // Waits 400ms after user stops typing before fetching
    return () => clearTimeout(timer);
  }, [activeCategory, searchQuery]);

  const loadFoods = async () => {
    setLoading(true);
    try {
      const data = await fetchCustomFoods({ category: activeCategory, search: searchQuery });
      if (data.success) setFoods(data.foods);
    } catch (error) {
      setFoods([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="food-list-container">
      <div className="menu-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        
        {/* STYLIZED "OUR MENU" HEADING */}
        <h2 className="section-title" style={{
          fontSize: '2.5rem',
          fontWeight: '900',
          background: 'linear-gradient(135deg, #ef4444, #f97316)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textTransform: 'uppercase',
          letterSpacing: '1.5px',
          margin: 0,
          borderLeft: '6px solid #ef4444',
          paddingLeft: '1rem',
          filter: 'drop-shadow(0px 4px 10px rgba(239, 68, 68, 0.3))'
        }}>
          Our Menu
        </h2>
        
        {/* Functional Search Bar */}
        <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
          <input 
            type="text" 
            placeholder="Search dishes..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="auth-input" 
            style={{ paddingLeft: '2.5rem', margin: 0 }}
          />
        </div>
      </div>

      <div className="category-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => { setActiveCategory(cat); setSearchQuery(''); }}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-state">Finding delicious food...</div>
      ) : foods.length === 0 ? (
        <div className="empty-state">No dishes found matching your criteria.</div>
      ) : (
        <div className="food-grid">
          {foods.map((food) => (
            <FoodCard key={food._id} food={food} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FoodList;
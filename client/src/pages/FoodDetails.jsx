// client/src/pages/FoodDetails.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Star, Clock, Flame, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { fetchFoodById } from '../services/api';
import './FoodDetails.css';

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getFoodDetail = async () => {
      try {
        setLoading(true);
        const data = await fetchFoodById(id);
        if (data?.success && data?.food) setFood(data.food);
        else if (data && !data.success) setError(data.message || 'Food item not found.');
        else setFood(data);
      } catch (err) {
        setError('Food item not found.');
      } finally {
        setLoading(false);
      }
    };
    getFoodDetail();
  }, [id]);

  if (loading) return <div className="loading-text">Loading details...</div>;
  if (error || !food) return <div className="error-text">{error || 'Dish not found'} <button onClick={() => navigate('/')}>Go Back</button></div>;

  const finalPrice = food.price || Math.floor((food.rating || 4.5) * 50);
  const totalTime = food.prepTimeMinutes ? (food.prepTimeMinutes + (food.cookTimeMinutes || 0)) : '20';
  const description = food.description || "A mouth-watering delicacy crafted with premium ingredients and our chef's signature spices. Prepared fresh and delivered piping hot straight to your door.";
  
  // Fallback ingredients if missing from API
  const ingredients = food.ingredients?.length > 0 ? food.ingredients : [
    'Premium Base Ingredients', 'Fresh Local Produce', 'Signature Chef Spices', 'Secret Sauce Blend', 'Love & Care'
  ];

  return (
    <div className="details-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Back
      </button>
      
      <div className="details-grid">
        <div className="details-image-wrapper">
          <img src={food.image} alt={food.name} className="details-image" />
        </div>
        
        <div className="details-content">
          <h1>{food.name}</h1>
          
          <div className="details-meta">
            <span className="meta-item rating"><Star size={16} fill="currentColor" /> {food.rating || '4.8'}</span>
            <span className="meta-item time"><Clock size={16} /> {totalTime} mins</span>
            <span className="meta-item category"><Flame size={16} /> {food.category || 'Special'}</span>
          </div>
          
          <div className="details-price">₹{finalPrice}</div>
          
          <p className="details-desc">{description}</p>
          
          <div className="ingredients-list">
            <h3>What's inside:</h3>
            <ul>
              {ingredients.map((ingredient, index) => (
                <li key={index}>
                  <CheckCircle2 size={16} className="ing-icon" /> {ingredient}
                </li>
              ))}
            </ul>
          </div>

          <button className="btn-add-large" onClick={() => { addToCart(food); toast.success(`Added ${food.name} to cart!`); }}>
            <ShoppingCart size={20} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
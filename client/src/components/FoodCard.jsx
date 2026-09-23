// client/src/components/FoodCard.jsx
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import './FoodCard.css';

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();
  
  // Use the price from the database, fallback to simulated if missing
  const price = food.price || Math.floor((food.rating || 4.5) * 50);
  
  // Safely calculate time to prevent "NaN mins"
  const prepTime = food.prepTimeMinutes || 25;

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart({
      _id: food._id, // Use _id for MongoDB compatibility
      name: food.name,
      image: food.image,
      price: price
    });
    toast.success(`${food.name} added to cart!`);
  };

  return (
    <Link to={`/food/${food._id}`} className="food-card">
      <div className="food-card-img-wrapper">
        <img src={food.image} alt={food.name} className="food-card-img" />
      </div>
      <div className="food-card-content">
        <div>
          <h3 className="food-card-title">{food.name}</h3>
          <div className="food-card-meta">
            <span>⭐ {food.rating || 4.5}</span>
            <span>⏱️ {prepTime} mins</span>
          </div>
        </div>
        <div className="food-card-footer">
          <span className="food-card-price">₹{price}</span>
          <button className="btn-add-cart" onClick={handleAddToCart}>
            Add
          </button>
        </div>
      </div>
    </Link>
  );
};

export default FoodCard;
// client/src/pages/Home.jsx
import { useState, useEffect } from 'react';
import FoodList from '../components/FoodList';
import './Home.css';

const Home = () => {
  const [greeting, setGreeting] = useState('');
  const [suggestion, setSuggestion] = useState('');

  // AI-like time-based contextual greeting
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good Morning!');
      setSuggestion('Start your day right with a healthy breakfast.');
    } else if (hour < 16) {
      setGreeting('Good Afternoon!');
      setSuggestion('Beat the midday slump with a delicious lunch.');
    } else if (hour < 20) {
      setGreeting('Good Evening!');
      setSuggestion('Unwind with our premium dinner selections.');
    } else {
      setGreeting('Late Night Cravings?');
      setSuggestion('We\'ve got the perfect midnight snacks for you.');
    }
  }, []);

  return (
    <div>
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-text">
            {/* Dynamic AI Greeting */}
            <p style={{ color: 'var(--primary-color)', fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
              {greeting}
            </p>
            <h1>
              Satisfy Your <span className="hero-highlight">Cravings</span>
              <br />In Minutes
            </h1>
            <p>{suggestion} Get fresh, hot food delivered fast.</p>
            <button className="btn-primary" onClick={() => window.scrollTo({ top: 600, behavior: 'smooth' })}>
              Explore Menu
            </button>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop" 
              alt="Delicious Food" 
            />
          </div>
        </div>
      </section>

      <FoodList />
    </div>
  );
};

export default Home;
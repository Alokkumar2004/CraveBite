// client/src/components/SmartAssistant.jsx
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquareText, X, Send, Sparkles, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { fetchCustomFoods } from '../services/api';
import './SmartAssistant.css';

const SmartAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm CraveAI 🤖. Tell me what you're craving (e.g., 'spicy', 'chicken', 'pizza', 'burger') and I'll find the perfect dish!", sender: 'ai' }
  ]);
  
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Helper function to extract the core food keyword from conversational text
  const extractKeyword = (query) => {
    const text = query.toLowerCase();
    if (text.includes('burger')) return 'burger';
    if (text.includes('pizza')) return 'pizza';
    if (text.includes('chicken') || text.includes('non-veg') || text.includes('meat')) return 'non-veg';
    if (text.includes('veg') && !text.includes('non-veg')) return 'veg';
    if (text.includes('dessert') || text.includes('sweet') || text.includes('cake')) return 'dessert';
    if (text.includes('drink') || text.includes('beverage') || text.includes('juice')) return 'beverage';
    if (text.includes('spicy')) return 'spicy';
    
    // If no specific keyword is found, just use the first word as a fallback
    return text.split(' ')[0];
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userQuery = input.trim();
    // Add user message to chat
    setMessages(prev => [...prev, { id: Date.now(), text: userQuery, sender: 'user' }]);
    setInput('');
    setIsTyping(true);

    try {
      // Extract the smart keyword from the user's sentence
      const searchKeyword = extractKeyword(userQuery);
      
      // Query the API based on the extracted keyword
      const data = await fetchCustomFoods({ search: searchKeyword, category: 'All' });
      
      setIsTyping(false);

      if (data.success && data.foods && data.foods.length > 0) {
        // Limit to 5-6 product recommendations
        const topMatches = data.foods.slice(0, 6);
        
        setMessages(prev => [...prev, { 
          id: Date.now() + 1, 
          text: `I found these delicious options for "${searchKeyword}":`, 
          sender: 'ai',
          recommendations: topMatches
        }]);
      } else {
        setMessages(prev => [...prev, { 
          id: Date.now() + 1, 
          text: `I couldn't find any exact matches for "${searchKeyword}". Try searching for 'veg', 'non-veg', or 'desserts'!`, 
          sender: 'ai' 
        }]);
      }
    } catch (error) {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: "Oops, I'm having trouble connecting to the kitchen right now. Please try again!", 
        sender: 'ai' 
      }]);
    }
  };

  const handleFoodClick = (foodId) => {
    setIsOpen(false);
    navigate(`/food/${foodId}`);
  };

  return (
    <div className="ai-assistant-wrapper">
      {isOpen && (
        <div className="ai-chat-window">
          <div className="ai-header">
            <Sparkles size={20} color="var(--primary-color)" />
            <h3>CraveAI</h3>
            <button onClick={() => setIsOpen(false)} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--text-light)', cursor: 'pointer' }}>
              <X size={20} />
            </button>
          </div>
          
          <div className="ai-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`message ${msg.sender}`} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div>{msg.text}</div>
                
                {/* Dynamic Product Recommendation Chips */}
                {msg.recommendations && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px', width: '100%' }}>
                    {msg.recommendations.map(food => (
                      <button 
                        key={food._id}
                        onClick={() => handleFoodClick(food._id)}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          background: 'var(--bg-card)',
                          border: '1px solid var(--primary-color)',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          color: 'var(--text-main)',
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'all 0.2s',
                          boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                        }}
                        onMouseOver={(e) => { e.currentTarget.style.background = 'var(--bg-main)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.background = 'var(--bg-card)'; }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', overflow: 'hidden' }}>
                          <span style={{ fontWeight: 'bold', fontSize: '0.9rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                            {food.name}
                          </span>
                          <span style={{ color: 'var(--primary-color)', fontSize: '0.85rem', fontWeight: 'bold' }}>
                            ₹{food.price}
                          </span>
                        </div>
                        <ChevronRight size={16} color="var(--primary-color)" style={{ flexShrink: 0 }} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="message ai" style={{ fontStyle: 'italic', opacity: 0.7 }}>
                CraveAI is searching...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="ai-input-area" onSubmit={handleSend}>
            <input 
              type="text" 
              className="ai-input" 
              placeholder="I'm craving..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isTyping}
            />
            <button type="submit" className="ai-send-btn" disabled={!input.trim() || isTyping}>
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      <button className="ai-fab" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={28} /> : <MessageSquareText size={28} />}
      </button>
    </div>
  );
};

export default SmartAssistant;
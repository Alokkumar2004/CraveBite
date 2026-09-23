// client/src/pages/MyOrders.jsx
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Clock, MapPin, XCircle, AlertTriangle, CheckCircle, Star } from 'lucide-react';
import { getMyOrders, cancelOrder, rateOrder } from '../services/api';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderToCancel, setOrderToCancel] = useState(null);
  const [, setTick] = useState(0); 

  const [hoveredRating, setHoveredRating] = useState({});

  useEffect(() => { 
    fetchOrders(); 
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await getMyOrders();
      if (data.success) setOrders(data.orders);
    } catch {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const executeCancel = async () => {
    if (!orderToCancel) return;
    try {
      await cancelOrder(orderToCancel);
      toast.success('Order cancelled successfully');
      fetchOrders();
    } catch {
      toast.error('Cannot cancel this order');
    } finally {
      setOrderToCancel(null); 
    }
  };

  const getSimulatedStatus = (order) => {
    if (order.status === 'Cancelled' || order.status === 'Delivered') return order.status;

    const orderTime = new Date(order.createdAt).getTime();
    const diffMinutes = (Date.now() - orderTime) / 60000; 

    if (diffMinutes < 1) return 'Pending';             
    if (diffMinutes < 6) return 'Preparing';           
    if (diffMinutes < 11) return 'Out for Delivery';   
    return 'Delivered';                                
  };

  const handleRate = async (orderId, star) => {
    try {
      const data = await rateOrder(orderId, star);
      if (data.success) {
        toast.success('Thank you for your feedback!');
        fetchOrders(); // Refresh orders to load the saved rating from the database
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit rating');
    }
  };

  const renderRatingUI = (order) => {
    const orderId = order._id;
    const currentRating = order.rating || 0; // Pulls the rating permanently from the database
    const currentHover = hoveredRating[orderId] || 0;
    const isRated = currentRating > 0; // Locks stars if already rated in database

    return (
      <div style={{ marginTop: '1.5rem', padding: '1rem 1.5rem', background: 'var(--bg-main)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid var(--border-color)', animation: 'popIn 0.4s ease-out' }}>
        <div>
          <span style={{ color: 'var(--text-main)', fontWeight: 'bold', display: 'block', marginBottom: '0.25rem' }}>How was your food?</span>
          <span style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>{isRated ? "Rating submitted successfully!" : "Tap a star to rate"}</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              onClick={() => handleRate(orderId, star)}
              onMouseEnter={() => !isRated && setHoveredRating(prev => ({ ...prev, [orderId]: star }))}
              onMouseLeave={() => !isRated && setHoveredRating(prev => ({ ...prev, [orderId]: 0 }))}
              disabled={isRated}
              style={{ 
                background: 'none', 
                border: 'none', 
                cursor: isRated ? 'default' : 'pointer', 
                padding: '0', 
                outline: 'none', 
                transition: 'transform 0.2s' 
              }}
            >
              <Star
                size={28}
                fill={(currentHover || currentRating) >= star ? '#f59e0b' : 'transparent'}
                color={(currentHover || currentRating) >= star ? '#f59e0b' : 'var(--text-light)'}
                style={{ 
                  transform: (!isRated && currentHover >= star) ? 'scale(1.15)' : 'scale(1)',
                  transition: 'all 0.2s ease',
                  opacity: isRated && currentRating < star ? 0.3 : 1 
                }}
              />
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderTracker = (status) => {
    const stages = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered'];
    if (status === 'Cancelled') return <div style={{ color: '#ef4444', fontWeight: 'bold', marginTop: '1rem', textAlign: 'center' }}>Order Cancelled</div>;
    
    const currentIndex = stages.indexOf(status);
    return (
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '12px', left: '0', right: '0', height: '4px', background: 'var(--border-color)', zIndex: 0 }}></div>
        <div style={{ position: 'absolute', top: '12px', left: '0', width: `${(currentIndex / 3) * 100}%`, height: '4px', background: 'var(--primary-color)', zIndex: 1, transition: 'width 0.5s ease-in-out' }}></div>
        
        {stages.map((stage, idx) => (
          <div key={stage} style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: idx <= currentIndex ? 'var(--primary-color)' : 'var(--bg-card)', border: `4px solid ${idx <= currentIndex ? 'var(--primary-color)' : 'var(--border-color)'}`, transition: 'all 0.5s ease' }}></div>
            <span style={{ fontSize: '0.8rem', color: idx <= currentIndex ? 'var(--text-main)' : 'var(--text-light)', fontWeight: idx <= currentIndex ? 'bold' : 'normal' }}>{stage}</span>
          </div>
        ))}
      </div>
    );
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-light)' }}>Loading orders...</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '3rem auto', padding: '0 1.5rem', position: 'relative' }}>
      <h1 style={{ color: 'var(--text-main)', fontSize: '2.5rem', marginBottom: '2rem' }}>My Orders</h1>
      {orders.length === 0 ? (
        <p style={{ color: 'var(--text-light)', textAlign: 'center' }}>No orders found.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {orders.map(order => {
            const displayStatus = getSimulatedStatus(order);

            return (
              <div key={order._id} style={{ background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border-color)', padding: '2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  <div>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Order #{order._id.slice(-6).toUpperCase()}</p>
                    <p style={{ color: 'var(--text-main)', fontWeight: 'bold' }}><Clock size={14} style={{ display: 'inline', marginRight: '4px' }}/> {new Date(order.createdAt).toLocaleString()}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ color: 'var(--text-main)', fontSize: '1.25rem', fontWeight: 'bold' }}>₹{order.totalAmount}</p>
                    
                    {(displayStatus === 'Pending' || displayStatus === 'Preparing') && (
                      <button 
                        onClick={() => setOrderToCancel(order._id)} 
                        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.25rem', marginTop: '0.5rem', padding: '0.25rem 0', width: '100%' }}
                      >
                        <XCircle size={14}/> Cancel
                      </button>
                    )}

                    {displayStatus === 'Delivered' && (
                      <p style={{ color: '#10b981', fontSize: '0.95rem', fontWeight: 'bold', marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px', margin: '0.5rem 0 0 0' }}>
                        <CheckCircle size={16} /> Successful
                      </p>
                    )}
                  </div>
                </div>

                {/* Items List */}
                <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' }}>
                  {order.items?.map(item => (
                    <div key={item._id} style={{ minWidth: '80px', textAlign: 'center' }}>
                      <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border-color)' }} />
                      <p style={{ color: 'var(--text-light)', fontSize: '0.8rem', marginTop: '0.5rem' }}>{item.quantity}x</p>
                    </div>
                  ))}
                </div>

                {/* Delivery Info */}
                <div style={{ background: 'var(--bg-main)', padding: '1rem', borderRadius: '8px', marginTop: '1rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <MapPin size={18} color="var(--primary-color)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', margin: 0 }}>
                    {order?.deliveryDetails?.roadName ? (
                      <>
                        {order.deliveryDetails.roadName}, {order.deliveryDetails.area}<br/>
                        {order.deliveryDetails.district} - {order.deliveryDetails.pincode}<br/>
                        📞 {order.deliveryDetails.mobileNumber}
                      </>
                    ) : (
                      <span style={{ fontStyle: 'italic', opacity: 0.7 }}>Address details not provided (Legacy Order)</span>
                    )}
                  </p>
                </div>

                {/* Live Tracking */}
                {renderTracker(displayStatus)}

                {/* Dynamic Rating UI (Uses order object to retain state after refresh) */}
                {displayStatus === 'Delivered' && renderRatingUI(order)}

              </div>
            );
          })}
        </div>
      )}

      {/* Confirmation Modal UI */}
      {orderToCancel && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ background: 'var(--bg-card)', padding: '2.5rem 2rem', borderRadius: '16px', border: '1px solid var(--border-color)', maxWidth: '400px', width: '100%', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
            <AlertTriangle size={56} color="#ef4444" style={{ margin: '0 auto 1.5rem', display: 'block' }} />
            <h3 style={{ color: 'var(--text-main)', fontSize: '1.5rem', marginBottom: '0.5rem', marginTop: 0 }}>Cancel Order?</h3>
            <p style={{ color: 'var(--text-light)', marginBottom: '2rem', lineHeight: 1.5 }}>Are you sure you want to cancel this order? This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                onClick={() => setOrderToCancel(null)} 
                style={{ flex: 1, padding: '0.85rem', borderRadius: '8px', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-main)', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' }}
              >
                No, Keep It
              </button>
              <button 
                onClick={executeCancel} 
                style={{ flex: 1, padding: '0.85rem', borderRadius: '8px', background: '#ef4444', border: 'none', color: 'white', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)' }}
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrders;
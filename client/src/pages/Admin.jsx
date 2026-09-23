// client/src/pages/Admin.jsx
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Trash2, AlertTriangle, LayoutList, Users, Star, Clock, MapPin } from 'lucide-react';
import { fetchCustomFoods, addCustomFood, deleteCustomFood, fetchAllOrders } from '../services/api';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('menu'); // 'menu' or 'orders'
  
  // Menu State
  const [foods, setFoods] = useState([]);
  const [imageMethod, setImageMethod] = useState('url');
  const [form, setForm] = useState({ name: '', category: 'pizza', price: '', image: '', description: '' });
  const [itemToDelete, setItemToDelete] = useState(null); 

  // Orders State
  const [allOrders, setAllOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => { 
    if (activeTab === 'menu') loadFoods();
    if (activeTab === 'orders') loadOrders();
  }, [activeTab]);

  // --- MENU LOGIC ---
  const loadFoods = async () => {
    try {
      const data = await fetchCustomFoods({ category: 'All' });
      if (data.success) setFoods(data.foods);
    } catch {
      setFoods([]);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image must be less than 5MB');
        return;
      }
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setForm({ ...form, image: reader.result });
      };
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.image) {
      toast.error('Please provide an image.');
      return;
    }
    try {
      await addCustomFood(form);
      toast.success('Food added successfully!');
      setForm({ name: '', category: 'pizza', price: '', image: '', description: '' });
      loadFoods();
    } catch (error) {
      toast.error('Failed to add food');
    }
  };

  const executeDelete = async () => {
    if (!itemToDelete) return;
    try {
      await deleteCustomFood(itemToDelete);
      toast.success('Food removed.');
      loadFoods();
    } catch {
      toast.error('Failed to delete item');
    } finally {
      setItemToDelete(null); 
    }
  };

  // --- ORDERS LOGIC ---
  const loadOrders = async () => {
    try {
      setLoadingOrders(true);
      const data = await fetchAllOrders();
      if (data.success) {
        const sortedOrders = data.orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setAllOrders(sortedOrders);
      }
    } catch {
      toast.error('Failed to load user orders');
    } finally {
      setLoadingOrders(false);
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

  return (
    <div style={{ maxWidth: '1000px', margin: '3rem auto', padding: '0 1.5rem', color: 'var(--text-main)', position: 'relative' }}>
      
      {/* Header & Tabs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 style={{ fontSize: '2.5rem', margin: 0 }}>Admin Dashboard</h1>
        
        <div style={{ display: 'flex', background: 'var(--bg-card)', borderRadius: '12px', padding: '0.5rem', border: '1px solid var(--border-color)' }}>
          <button 
            onClick={() => setActiveTab('menu')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: activeTab === 'menu' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'menu' ? 'white' : 'var(--text-light)', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s' }}
          >
            <LayoutList size={18} /> Menu Database
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: activeTab === 'orders' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'orders' ? 'white' : 'var(--text-light)', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s' }}
          >
            <Users size={18} /> User Orders
          </button>
        </div>
      </div>
      
      {/* ================= TAB 1: MENU MANAGEMENT ================= */}
      {activeTab === 'menu' && (
        <>
          <form onSubmit={handleSubmit} style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '3rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3>Add New Dish</h3>
            <input placeholder="Dish Name" className="auth-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            
            <select className="auth-input" value={form.category} onChange={e => setForm({...form, category: e.target.value})} style={{ background: 'var(--bg-main)', color: 'var(--text-main)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <option value="veg">Veg</option>
              <option value="non-veg">Non-Veg</option>
              <option value="pizza">Pizza</option>
              <option value="burger">Burger</option>
              <option value="desserts">Desserts</option>
              <option value="beverages">Beverages</option>
              <option value="pasta">Pasta</option>
            </select>
            
            <input type="number" placeholder="Price (₹)" className="auth-input" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Image Source:</label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input type="radio" name="imageMethod" checked={imageMethod === 'url'} onChange={() => { setImageMethod('url'); setForm({...form, image: ''}); }} />
                Image URL
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input type="radio" name="imageMethod" checked={imageMethod === 'file'} onChange={() => { setImageMethod('file'); setForm({...form, image: ''}); }} />
                Upload from Device
              </label>
            </div>

            {imageMethod === 'url' ? (
              <input type="url" placeholder="Paste Image URL here" className="auth-input" value={form.image} onChange={e => setForm({...form, image: e.target.value})} required />
            ) : (
              <div style={{ background: 'var(--bg-main)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                 <input type="file" accept="image/*" onChange={handleFileChange} required />
                 {form.image && imageMethod === 'file' && (
                    <img src={form.image} alt="Preview" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px', marginTop: '1rem', display: 'block' }} />
                 )}
              </div>
            )}

            <textarea placeholder="Description" className="auth-input" value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows="2" style={{ resize: 'vertical' }} />
            <button type="submit" className="auth-btn">Add Item to Database</button>
          </form>

          <h3>Manage Menu Database ({foods.length} items)</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            {foods.map(f => (
              <div key={f._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-card)', border: '1px solid var(--border-color)', padding: '1rem', borderRadius: '8px' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <img src={f.image} alt={f.name} style={{ width: '50px', height: '50px', borderRadius: '6px', objectFit: 'cover' }} />
                  <div>
                    <h4 style={{ margin: 0 }}>{f.name}</h4>
                    <p style={{ color: 'var(--primary-color)', margin: '0.25rem 0 0 0', fontWeight: 'bold' }}>₹{f.price} | <span style={{ color: 'var(--text-light)', fontWeight: 'normal' }}>{f.category.toUpperCase()}</span></p>
                  </div>
                </div>
                <button 
                  onClick={() => setItemToDelete(f._id)} 
                  style={{ background: '#ef4444', color: 'white', border: 'none', padding: '0.6rem 1rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 'bold', transition: 'background 0.2s' }}
                  onMouseOver={(e) => e.currentTarget.style.background = '#dc2626'}
                  onMouseOut={(e) => e.currentTarget.style.background = '#ef4444'}
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ================= TAB 2: USER ORDERS ================= */}
      {activeTab === 'orders' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {loadingOrders ? (
            <p style={{ textAlign: 'center', color: 'var(--text-light)', padding: '3rem' }}>Loading user orders...</p>
          ) : allOrders.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-light)', padding: '3rem', background: 'var(--bg-card)', borderRadius: '12px' }}>No orders found in the database.</p>
          ) : (
            allOrders.map(order => {
              const status = getSimulatedStatus(order);
              const rating = order.rating || 0; // Fetches the saved rating from the database

              return (
                <div key={order._id} style={{ background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '1.5rem', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>
                  
                  {/* Order Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Users size={18} color="var(--primary-color)"/> 
                        {order.user?.name || 'Guest User'}
                      </h3>
                      <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '0.9rem' }}>{order.user?.email || 'No email provided'}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ 
                        padding: '0.3rem 0.8rem', 
                        borderRadius: '20px', 
                        fontSize: '0.85rem', 
                        fontWeight: 'bold',
                        background: status === 'Delivered' ? 'rgba(16, 185, 129, 0.1)' : status === 'Cancelled' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                        color: status === 'Delivered' ? '#10b981' : status === 'Cancelled' ? '#ef4444' : '#f59e0b'
                      }}>
                        {status}
                      </span>
                      <p style={{ margin: '0.5rem 0 0 0', color: 'var(--text-light)', fontSize: '0.85rem' }}>
                        <Clock size={12} style={{ display: 'inline', marginRight: '4px' }}/> 
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Items Ordered */}
                  <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', marginBottom: '1rem', paddingBottom: '0.5rem' }}>
                    {order.items?.map(item => (
                      <div key={item._id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--bg-main)', padding: '0.5rem', borderRadius: '8px', minWidth: '200px' }}>
                        <img src={item.image} alt={item.name} style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }} />
                        <div>
                          <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 'bold' }}>{item.name}</p>
                          <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-light)' }}>{item.quantity} x ₹{item.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Footer: Delivery & Rating */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
                    
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: 'var(--text-light)' }}>
                      <MapPin size={16} color="var(--primary-color)" style={{ marginTop: '2px' }}/>
                      <p style={{ fontSize: '0.85rem', margin: 0, lineHeight: 1.4 }}>
                        {order?.deliveryDetails?.roadName ? (
                          <>{order.deliveryDetails.roadName}, {order.deliveryDetails.area}<br/>{order.deliveryDetails.mobileNumber}</>
                        ) : 'No address attached'}
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      {/* User Rating Indicator */}
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.8rem', color: 'var(--text-light)' }}>Customer Rating</p>
                        <div style={{ display: 'flex', gap: '2px' }}>
                          {[1, 2, 3, 4, 5].map(star => (
                            <Star 
                              key={star} 
                              size={16} 
                              fill={rating >= star ? '#f59e0b' : 'transparent'} 
                              color={rating >= star ? '#f59e0b' : 'var(--text-light)'} 
                              style={{ opacity: rating === 0 ? 0.3 : 1 }}
                            />
                          ))}
                        </div>
                      </div>
                      <div style={{ fontSize: '1.25rem', fontWeight: '900', color: 'var(--text-main)' }}>
                        Total: ₹{order.totalAmount}
                      </div>
                    </div>
                  </div>

                </div>
              )
            })
          )}
        </div>
      )}

      {/* Database Deletion Confirmation Modal */}
      {itemToDelete && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ background: 'var(--bg-card)', padding: '2.5rem 2rem', borderRadius: '16px', border: '1px solid var(--border-color)', maxWidth: '400px', width: '100%', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
            <AlertTriangle size={56} color="#ef4444" style={{ margin: '0 auto 1.5rem', display: 'block' }} />
            <h3 style={{ color: 'var(--text-main)', fontSize: '1.5rem', marginBottom: '0.5rem', marginTop: 0 }}>Delete Menu Item?</h3>
            <p style={{ color: 'var(--text-light)', marginBottom: '2rem', lineHeight: 1.5 }}>
              Are you sure you want to permanently remove this dish from the database? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                onClick={() => setItemToDelete(null)} 
                style={{ flex: 1, padding: '0.85rem', borderRadius: '8px', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-main)', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseOver={(e) => e.currentTarget.style.background = 'var(--bg-main)'}
                onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
              >
                Cancel
              </button>
              <button 
                onClick={executeDelete} 
                style={{ flex: 1, padding: '0.85rem', borderRadius: '8px', background: '#ef4444', border: 'none', color: 'white', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)' }}
                onMouseOver={(e) => e.currentTarget.style.background = '#dc2626'}
                onMouseOut={(e) => e.currentTarget.style.background = '#ef4444'}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
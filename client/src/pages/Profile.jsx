// client/src/pages/Profile.jsx
import { useState, useEffect } from 'react';
import { User, Mail, Calendar, Crown, Sparkles, Edit3, X, Check, Heart } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../services/api';
import './Profile.css';

const Profile = () => {
  const { user, login } = useAuth(); 
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: user?.name || '' });
  const [profileData, setProfileData] = useState({ 
    name: 'User', 
    email: 'user@example.com', 
    role: 'Food Lover',
    isAdmin: false,
    memberSince: '2026' 
  });

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('userInfo'));
    const activeUser = user || storedUser;
    
    if (activeUser) {
      // Check if the user role is admin (matching your Navbar logic)
      const isAdmin = activeUser.role === 'admin';
      
      setProfileData({
        name: activeUser.name || 'User',
        email: activeUser.email || 'user@example.com',
        role: isAdmin ? 'Administrator' : 'Food Lover',
        isAdmin: isAdmin,
        memberSince: '2026'
      });
      setFormData({ name: activeUser.name || '' });
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const data = await updateProfile(formData);
      if (data.success) {
        toast.success('Profile updated successfully!');
        if (login) login(data.user);
        setProfileData(prev => ({ ...prev, name: formData.name }));
        setIsEditing(false);
      }
    } catch {
      toast.error('Failed to update profile.');
    }
  };

  const handlePremiumToggle = () => {
    toast('Coming soon in the next update!', {
      icon: '🚀',
      style: {
        background: 'var(--bg-card)',
        color: 'var(--text-main)',
        border: '1px solid var(--primary-color)'
      }
    });
  };

  return (
    <div className="profile-container">
      
      <div className="profile-hero-card">
        <div className="profile-avatar-wrapper">
          <div className="profile-avatar-circle">
            {profileData.name.charAt(0).toUpperCase()}
          </div>
        </div>

        <div className="profile-hero-info">
          <div className="profile-name-row">
            <h1>{profileData.name}</h1>
            
            {/* Conditional Badge Rendering based on Admin Status */}
            {profileData.isAdmin ? (
              <span 
                className="profile-role-badge" 
                style={{ 
                  color: '#f59e0b', 
                  background: 'rgba(245, 158, 11, 0.1)', 
                  border: '1px solid rgba(245, 158, 11, 0.3)' 
                }}
              >
                <Crown size={16} /> {profileData.role}
              </span>
            ) : (
              <span className="profile-role-badge">
                <Heart size={16} /> {profileData.role}
              </span>
            )}
            
          </div>
          <p className="profile-email-text"><Mail size={16} /> {profileData.email}</p>
        </div>

        <button onClick={() => setIsEditing(!isEditing)} className="profile-edit-btn">
          {isEditing ? <><X size={16} /> Cancel</> : <><Edit3 size={16} /> Edit Profile</>}
        </button>
      </div>

      <div className="profile-grid">
        
        <div className="profile-card">
          <h3><User size={20} color="var(--primary-color)" /> Account Details</h3>
          
          {isEditing ? (
            <form onSubmit={handleUpdate} className="edit-form" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1rem' }}>
              <div>
                <label className="info-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Full Name</label>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={e => setFormData({ name: e.target.value })} 
                  className="auth-input" 
                  style={{ width: '100%', margin: 0 }}
                  required
                />
              </div>
              <button type="submit" className="premium-upgrade-btn" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                <Check size={18} /> Save Changes
              </button>
            </form>
          ) : (
            <div>
              <div className="profile-info-item">
                <span className="info-label">Full Name</span>
                <span className="info-value">{profileData.name}</span>
              </div>
              <div className="profile-info-item">
                <span className="info-label">Email Address</span>
                <span className="info-value">{profileData.email}</span>
              </div>
              <div className="profile-info-item">
                <span className="info-label">Member Since</span>
                <span className="info-value"><Calendar size={14} style={{display:'inline', marginRight:'4px'}}/> {profileData.memberSince}</span>
              </div>
            </div>
          )}
        </div>

        <div className="profile-card premium-card">
          <div className="premium-badge-tag"><Sparkles size={14} /> VIP Perks</div>
          <div className="premium-icon-wrapper">
            <Crown size={32} />
          </div>
          <h3>CraveBite Premium</h3>
          <p className="premium-desc">Get free delivery on all orders over ₹100, priority order preparation, and exclusive menu items.</p>
          
          <button onClick={handlePremiumToggle} className="premium-upgrade-btn">
            Upgrade Now - ₹99/mo
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;
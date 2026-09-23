// client/src/layouts/MainLayout.jsx
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import SmartAssistant from '../components/SmartAssistant'; // <-- Import it here
import './MainLayout.css';

const MainLayout = () => {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      
      {/* CraveAI Floating Assistant */}
      <SmartAssistant />

      <footer className="footer">
        <h2>Crave<span className="footer-primary">Bite</span></h2>
        <p>© {new Date().getFullYear()} CraveBite. Crafted for your cravings.</p>
      </footer>
    </div>
  );
};

export default MainLayout;
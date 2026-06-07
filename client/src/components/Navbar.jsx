import { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          
          <div className="logo">Vibely</div>

          <div className="menu desktop-menu">
            <Link to="/">Home</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/explore">Explore</Link>
            {user ? <button onClick={logout} className="logout-btn">Logout</button> : <Link to="/login">Login</Link>}
          </div>

          {!user && (
            <div className="desktop-btn">
              <Link to="/register" className="logout-btn">Register</Link>
            </div>
          )}

          <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? "✖" : "☰"}
          </div>
        </div>

        {isOpen && (
          <div className="mobile-menu">
            <Link to="/">Home</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/explore">Explore</Link>
            {user ? (
              <button onClick={logout} className="logout-btn">Logout</button>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
          </div>
        )}
      </nav>

      {/* Internal CSS */}
      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          width: 100%;
          background: rgba(255,255,255,0.9);
          backdrop-filter: blur(10px);
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          z-index: 1000;
        }

        .navbar-container {
          max-width: 1100px;
          margin: auto;
          padding: 12px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 24px;
          font-weight: bold;
          color: #2563eb;
        }

        .menu a {
          margin: 0 15px;
          text-decoration: none;
          color: #333;
          transition: 0.3s;
        }

        .menu a:hover {
          color: #2563eb;
        }

        .logout-btn {
          background: linear-gradient(45deg, #3b82f6, #6366f1);
          color: white;
          border: none;
          padding: 8px 18px;
          border-radius: 20px;
          cursor: pointer;
        }

        .logout-btn:hover {
          transform: scale(1.05);
        }

        .mobile-toggle {
          display: none;
          font-size: 24px;
          cursor: pointer;
        }

        .mobile-menu {
          display: none;
        }

        @media (max-width: 768px) {
          .desktop-menu,
          .desktop-btn {
            display: none;
          }

          .mobile-toggle {
            display: block;
          }

          .mobile-menu {
            display: flex;
            flex-direction: column;
            background: white;
            padding: 15px;
            gap: 10px;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
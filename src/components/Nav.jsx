import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Nav.css';
import LoginModal from './LoginModal';

function Nav() {
  const { user, logout } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <Link to="/" className="navbar-logo">
          ห้องซ้อมดนตรี
        </Link>
        <nav className="navbar-links">
          <Link to="/booking">จองห้องซ้อม</Link>

          {/* check if 'user' exists */}
          {user ? (
            <>
              {/* have user */}
              <span className="welcome-user">Welcome, {user.username}</span>
              <Link><a className="logout-button" onClick={logout} to="/">
                ออกจากระบบ
              </a></Link>
            </>
          ) : (
            // no user
            <a className="login-button" onClick={() => setIsModalOpen(true)}>
              เข้าสู่ระบบ
            </a>
          )}
        </nav>
      </header>

      {!user && <LoginModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
    </>
  );
}

export default Nav;
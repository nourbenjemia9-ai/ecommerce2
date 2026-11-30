import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiShoppingCart, FiMenu, FiX, FiUser, FiLogOut, FiLogIn } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🛍️</span>
          EComm Store
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>

        <div className={`navbar-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <Link
            to="/"
            className="nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/products"
            className="nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Products
          </Link>

          {!user ? (
            <>
              <Link
                to="/login"
                className="nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <FiLogIn /> Login
              </Link>
              <Link
                to="/register"
                className="nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Register
              </Link>
            </>
          ) : (
            <>
              {isAdmin && (
                <Link
                  to="/admin"
                  className="nav-link admin-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
              )}
              {!isAdmin && (
                <>
                  <Link
                    to="/cart"
                    className="nav-link cart-link"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <FiShoppingCart /> Cart
                  </Link>
                  <Link
                    to="/orders"
                    className="nav-link"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Orders
                  </Link>
                </>
              )}
              <div className="nav-user">
                <FiUser className="user-icon" />
                <span>{user.username}</span>
              </div>
              <button
                className="nav-link logout-btn"
                onClick={handleLogout}
              >
                <FiLogOut /> Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

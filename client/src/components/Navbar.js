import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { FaShoppingCart, FaUser, FaSignOutAlt, FaCog, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-container">
          <Link to="/" className="navbar-brand" onClick={closeMenu}>
            Ecommerce App
          </Link>
          
          <button className="navbar-toggle" onClick={toggleMenu}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
          
          <ul className={`navbar-nav ${isMenuOpen ? 'navbar-nav-open' : ''}`}>
            <li>
              <Link to="/" onClick={closeMenu}>Inicio</Link>
            </li>
            <li>
              <Link to="/store" onClick={closeMenu}>Tienda</Link>
            </li>
            <li>
              <Link to="/cart" onClick={closeMenu} className="cart-link">
                <FaShoppingCart />
                <span>Carrito</span>
                {getCartCount() > 0 && (
                  <span className="cart-badge">
                    {getCartCount()}
                  </span>
                )}
              </Link>
            </li>
            
            {user ? (
              <>
                <li>
                  <span className="user-info">
                    <FaUser />
                    {user.name}
                  </span>
                </li>
                {user.role === 'admin' && (
                  <li>
                    <Link to="/admin" onClick={closeMenu} className="admin-link">
                      <FaCog />
                      Admin
                    </Link>
                  </li>
                )}
                <li>
                  <button 
                    onClick={handleLogout}
                    className="logout-btn"
                  >
                    <FaSignOutAlt />
                    Cerrar Sesión
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" onClick={closeMenu}>Iniciar Sesión</Link>
                </li>
                <li>
                  <Link to="/register" onClick={closeMenu}>Registrarse</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

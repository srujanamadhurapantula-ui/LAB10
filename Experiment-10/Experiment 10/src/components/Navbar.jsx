import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">SPA Routing</div>
      <ul className="nav-links">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/products"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Products
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Contact (Protected)
          </NavLink>
        </li>
        <li>
          <select
            onChange={(e) => {
              if (e.target.value) navigate(e.target.value);
            }}
            className="experiment-select"
            defaultValue=""
          >
            <option value="" disabled>Experiments</option>
            <option value="/experiment-2">Exp 2</option>
            <option value="/experiment-3">Exp 3</option>
            <option value="/experiment-4">Exp 4</option>
            <option value="/experiment-5">Exp 5</option>
            <option value="/experiment-6">Exp 6</option>
            <option value="/experiment-7">Exp 7</option>
            <option value="/experiment-8">Exp 8</option>
            <option value="/component-test">Comp Test</option>
            <option value="/lab-eval">Lab Eval</option>
          </select>
        </li>
      </ul>
      <div className="nav-auth">
        {isAuthenticated ? (
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        ) : (
          <NavLink to="/login" className="btn-login">
            Login
          </NavLink>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

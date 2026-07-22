import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import styles from './Login.module.css';
import { ReactComponent as Logo } from "../../assets/image/logo.svg";

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'user'
  });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await login({
        email: formData.email,
        password: formData.password
      });

      // Navigate based on user role
      if (formData.role === 'admin') {
        navigate('/react-ecommerce-store/admin');
      } else {
        navigate('/react-ecommerce-store/browse');
      }
    } catch (error) {
      setError(error.message || 'Login failed. Please check your credentials.');
    }
  };

  const animations = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 }
  };

  return (
    <div className={styles.loginContainer}>
      <motion.div 
        className={styles.loginCard}
        variants={animations}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.5 }}
      >
        <div className={styles.logoSection}>
          <Logo className={styles.logo} />
          <h1>Game Store</h1>
          <p>Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.loginForm}>
          {error && <div className={styles.errorMessage}>{error}</div>}
          
          <div className={styles.inputGroup}>
            <label htmlFor="role">Account Type</label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="user">Regular User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className={styles.buttonContainer}>
            <button type="submit" className={styles.signInButton}>
              Sign In
            </button>
            <button 
              type="button" 
              className={styles.createAccountButton}
              onClick={() => navigate('/react-ecommerce-store/create-account')}
            >
              Create Account
            </button>
          </div>
        </form>

        <button 
          className={styles.backButton}
          onClick={() => navigate('/react-ecommerce-store/browse')}
        >
          Back to Store
        </button>
      </motion.div>
    </div>
  );
};

export default Login;





import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { useOrders } from '../../contexts/OrderContext';
import cartService from '../../services/cartService';
import styles from './Checkout.module.css';
import { ReactComponent as Arrow } from "../../assets/image/arrow.svg";
import { ReactComponent as CreditCard } from "../../assets/image/creditcard.svg";
import { ReactComponent as Lock } from "../../assets/image/lock.svg";

const Checkout = ({ cart, cartAmount, clearCart }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { createOrder } = useOrders();
  const [formData, setFormData] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    email: user?.email || '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
    paymentMethod: 'credit',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  // Redirect guests to login — orders require an authenticated user
  useEffect(() => {
    if (!user) {
      navigate('/react-ecommerce-store/login');
    }
  }, [user, navigate]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => {
      const game = item.game || item;
      const price = typeof game.price === 'string' ? parseFloat(game.price.replace('$', '')) : parseFloat(game.price);
      const quantity = item.quantity || 1;
      return total + (isNaN(price) ? 0 : price * quantity);
    }, 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.08; // 8% tax
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      // Guests must sign in before placing orders
      navigate('/react-ecommerce-store/login');
      return;
    }

    setIsProcessing(true);

    // Build order payload (backend will use the user's cart)
    const orderPayload = {
      shippingAddress: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        zipCode: formData.zipCode,
        country: formData.country
      },
      // Use same address for billing if not specified
      billingAddress: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        zipCode: formData.zipCode,
        country: formData.country
      },
      paymentMethod: formData.paymentMethod
    };

    try {
      // First clear the server cart to ensure clean sync
      try {
        await cartService.clearCart();
        console.log('Cleared server cart for fresh sync');

        // Sync all local cart items to server
        if (Array.isArray(cart) && cart.length > 0) {
          for (const item of cart) {
            const game = item.game || item;
            const qty = item.quantity || 1;
            if (!game || !game._id) {
              throw new Error(`Invalid game data in cart: ${JSON.stringify(game)}`);
            }
            await cartService.addToCart(game._id, qty);
          }
        } else {
          throw new Error('No items in cart');
        }

        // Verify the sync was successful
        const serverCart = await cartService.getCart();
        if (!serverCart || !serverCart.items || serverCart.items.length === 0) {
          throw new Error('Failed to sync cart items to server');
        }
        console.log('Successfully synced cart with server');
      } catch (syncErr) {
        console.error('Failed to sync cart to server:', syncErr);
        throw new Error(`Cart sync failed: ${syncErr.message}`);
      }

      await createOrder(orderPayload);

      // Simulate payment processing delay then show success
      setTimeout(() => {
        setIsProcessing(false);
        setOrderComplete(true);

        // Clear cart after successful order
        setTimeout(() => {
          clearCart();
          navigate('/react-ecommerce-store/browse');
        }, 3000);
      }, 1000);
    } catch (error) {
      console.error('Order creation failed:', error);
      setIsProcessing(false);

      // Prefer server-provided error information when available
      const apiError = error && (error.data || error.details || {});
      let errorMessage = apiError.message || error.message || 'Failed to create order. Please try again or contact support.';

      // Map common server messages to friendly UI text
      if (errorMessage.includes('Cart sync failed')) {
        errorMessage = 'Failed to sync your cart with the server. Please refresh the page and try again.';
      } else if (errorMessage.includes('Cart not found') || errorMessage.includes('cart not found')) {
        errorMessage = 'Your cart could not be found. Please refresh the page.';
      } else if (errorMessage.includes('Cart is empty') || errorMessage.includes('empty')) {
        errorMessage = 'Your cart is empty. Please add items before checking out.';
      } else if (errorMessage.includes('no longer available')) {
        errorMessage = 'One or more games in your cart are no longer available. Please remove them and try again.';
      } else if (errorMessage.toLowerCase().includes('token') || errorMessage.toLowerCase().includes('authentication') || errorMessage.toLowerCase().includes('invalid')) {
        errorMessage = 'Please sign in again to complete your purchase.';
        navigate('/react-ecommerce-store/login');
      }

      // If server sent validation details, append them for debugging (dev only)
      if (apiError && apiError.details) {
        const details = typeof apiError.details === 'object' ? JSON.stringify(apiError.details) : apiError.details;
        console.warn('Server error details:', details);
        // Show short version to user
        errorMessage += `\n\nDetails: ${Array.isArray(apiError.details) ? apiError.details.join('; ') : (apiError.details.message || apiError.details)}`;
      }

      alert(errorMessage);
    }
  };

  const animations = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  if (cart.length === 0 && !orderComplete) {
    return (
      <div className={styles.checkoutContainer}>
        <div className={styles.emptyCart}>
          <h1>Your cart is empty</h1>
          <p>Add some games to your cart before checkout</p>
          <button 
            className={styles.browseButton}
            onClick={() => navigate('/react-ecommerce-store/browse')}
          >
            Browse Games
          </button>
        </div>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className={styles.checkoutContainer}>
        <motion.div 
          className={styles.successMessage}
          variants={animations}
          initial="initial"
          animate="animate"
        >
          <div className={styles.successIcon}>✓</div>
          <h1>Order Successful!</h1>
          <p>Thank you for your purchase. You will receive a confirmation email shortly.</p>
          <p>Redirecting you back to the store...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={styles.checkoutContainer}>
      <div className={styles.checkoutHeader}>
        <button 
          className={styles.backButton}
          onClick={() => navigate('/react-ecommerce-store/browse')}
        >
          <Arrow className={styles.arrow} />
          Back to Store
        </button>
        <h1>Checkout</h1>
      </div>

      <div className={styles.checkoutContent}>
        <div className={styles.checkoutForm}>
          <motion.form 
            onSubmit={handleSubmit}
            variants={animations}
            initial="initial"
            animate="animate"
          >
            <div className={styles.formSection}>
              <h2>Shipping Information</h2>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>ZIP Code</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Country</label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Country</option>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="UK">United Kingdom</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="JP">Japan</option>
                    <option value="AU">Australia</option>
                    <option value="IN">India</option>
                    <option value="CN">China</option>
                    <option value="BR">Brazil</option>
                    <option value="ZA">South Africa</option>
                    <option value="RU">Russia</option>
                    <option value="ES">Spain</option>
                    <option value="IT">Italy</option>
                    <option value="MX">Mexico</option>
                  </select>
                </div>
              </div>
            </div>

            <div className={styles.formSection}>
              <h2>Payment Information</h2>
              <div className={styles.paymentMethods}>
                <label className={styles.paymentOption}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="credit"
                    checked={formData.paymentMethod === 'credit'}
                    onChange={handleInputChange}
                  />
                  <CreditCard className={styles.paymentIcon} />
                  Credit Card
                </label>
                <label className={styles.paymentOption}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    checked={formData.paymentMethod === 'paypal'}
                    onChange={handleInputChange}
                  />
                  <div className={styles.paypalIcon}>PP</div>
                  PayPal
                </label>
              </div>

              {formData.paymentMethod === 'credit' && (
                <div className={styles.cardForm}>
                  <div className={styles.inputGroup}>
                    <label>Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="1234 5678 9012 3456"
                      required
                    />
                  </div>
                  <div className={styles.formGrid}>
                    <div className={styles.inputGroup}>
                      <label>Expiry Date</label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        required
                      />
                    </div>
                    <div className={styles.inputGroup}>
                      <label>CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        required
                      />
                    </div>
                  </div>
                  <div className={styles.inputGroup}>
                    <label>Name on Card</label>
                    <input
                      type="text"
                      name="nameOnCard"
                      value={formData.nameOnCard}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              )}
            </div>

            <div className={styles.securityNote}>
              <Lock className={styles.lockIcon} />
              <span>Your payment information is secure and encrypted</span>
            </div>

            <button 
              type="submit" 
              className={styles.checkoutButton}
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing...' : `Complete Order - $${calculateTotal().toFixed(2)}`}
            </button>
          </motion.form>
        </div>

        <div className={styles.orderSummary}>
          <h2>Order Summary</h2>
          <div className={styles.cartItems}>
            {cart.map((item, index) => {
              const game = item.game || item;
              return (
                <div key={index} className={styles.cartItem}>
                  <img src={game.cover} alt={game.name} className={styles.itemImage} />
                  <div className={styles.itemInfo}>
                    <h3>{game.name}</h3>
                    <p>{game.genre}</p>
                    <span className={styles.itemPrice}>${parseFloat(game.price).toFixed(2)}</span>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className={styles.priceBreakdown}>
            <div className={styles.priceRow}>
              <span>Subtotal</span>
              <span>${calculateSubtotal().toFixed(2)}</span>
            </div>
            <div className={styles.priceRow}>
              <span>Tax (8%)</span>
              <span>${calculateTax().toFixed(2)}</span>
            </div>
            <div className={styles.priceRowTotal}>
              <span>Total</span>
              <span>${calculateTotal().toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;





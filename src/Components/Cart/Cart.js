import styles from './Cart.module.css';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ReactComponent as Right } from "../../assets/image/arrowRight.svg";
import { ReactComponent as Cross } from "../../assets/image/cross.svg";
import { motion } from "framer-motion";
import AnimatedCart from '../../pages/AnimatedPage/AnimatedCart';

const Cart = props => {
    const {
        cartAmount,
        cart,
        handleCloseCart,
        handleHover,
        hoverState,
        clearCart,
        handleRemoveFromCart,
        openGamePage
    } = props;

    const navigate = useNavigate();
    let newTotal = 0;
    newTotal = cart.reduce((total, item) => {
        const game = item.game || item;
        const price = typeof game.price === 'string' ? parseFloat(game.price.replace('$', '')) : parseFloat(game.price);
        const quantity = item.quantity || 1;
        return total + (isNaN(price) ? 0 : price * quantity);
    }, 0).toFixed(2);

    const variants = {
        initial: { x: 100 },
        animate: { x: 0, transition: {  x: { type: "spring", duration: 1.2, bounce: 0.4 }} },
        exit: { x: 100, transition: {  x: { type: "spring", duration: 1.2, bounce: 0.575 }} },
    }

    return (
        <div className={styles.cartWindow}>
                <div className={styles.back} onClick={handleCloseCart}>
    
                </div>
            <AnimatedCart>
                    <div 
                      className={styles.cart} 
                      style={{ backgroundColor: "#1A1A1A", height: "100vh" }}
                    >
                        <div className={styles.top}>
                            <div className={styles.topHeader}>
                                <h2>{cartAmount >= 1 ? cartAmount > 1 ? `${cartAmount} games` : "1 game" : "No games added"}</h2>
                                <h3 onClick={clearCart}>{cartAmount >= 1 ? "Clear" : ""}</h3>
                            </div>
            
                            <div className={styles.topGames}>
                                {cart.map((item, i) => {
                                    const game = item.game || item;
                                    return <motion.div 
                                             className={styles.item} 
                                             key={i} 
                                             variants={variants} 
                                             initial="initial" 
                                             animate="animate" 
                                             exit="exit"
                                            >
                                              <h3 id={game.surname} onClick={openGamePage}>{game.name}</h3>
                                              <div>
                                                  ${parseFloat(game.price).toFixed(2)}
                                                  <button id={game._id || game.id} onClick={handleRemoveFromCart} className={styles.removeButton} aria-label="Close">
                                                      <Cross className={styles.cross} />
                                                  </button>
                                              </div>
                                            </motion.div>
                                })}
                            </div>
                        </div>
            
                        <div 
                          className={styles.bottom}  
                          style={{ width: "87.5%" , display: "flex", justifyContent: "space-between", alignItems: "center" }}
                        >
                                <h3>Total: ${newTotal}</h3>
                                <button 
                                  id="24" 
                                  onMouseEnter={handleHover} 
                                  onMouseLeave={handleHover} 
                                  onClick={() => {
                                    handleCloseCart();
                                    navigate('/react-ecommerce-store/checkout');
                                  }}
                                  style={{ color: hoverState[24].hovered ? "#92f" : "#fff" }} 
                                  aria-label="Checkout"
                                >
                                    Checkout
                                    <Right 
                                      className={styles.right}
                                      style={{ fill: hoverState[24].hovered ? "#92f" : "#fff" }}
                                    />
                                </button>
                        </div>
                    </div>
                    </AnimatedCart>
        </div>
    );
  }
  
  export default Cart;
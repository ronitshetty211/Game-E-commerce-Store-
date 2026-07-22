import { Routes, Route, useNavigate, useLocation, Navigate } from "react-router-dom";
import React, { useEffect, useState } from 'react';
import Browse from './pages/Browse/Browse';
import GamePage from './pages/GamePage/GamePage';
import NotFound from './pages/NotFound/NotFound';
import Login from './pages/Login/Login';
import CreateAccount from './pages/CreateAccount/CreateAccount';
import AdminDashboard from './pages/AdminDashboard/AdminDashboard';
import AddGame from './pages/AddGame/AddGame';
import Checkout from './pages/Checkout/Checkout';
import { AnimatePresence } from "framer-motion";
import { useAuth } from './contexts/AuthContext';
import filterNames from './utils/filterNames';
import templateGame from './utils/templateGame';
import gamesService from './services/gamesService';
import cartService from './services/cartService';

function AppWithBackend() {
  const [currentFilter, setCurrentFilter] = useState("none");
  const [allGames, setAllGames] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartAmount, setCartAmount] = useState(0);
  const [shownGames, setShownGames] = useState([]);
  const [reviewDisplay, setReviewDisplay] = useState(false);
  const [cartDisplayed, setCartDisplayed] = useState(false);
  const [search, setSearch] = useState("");
  const [searching, setSearching] = useState(false);
  const [browsing, setBrowsing] = useState(true);
  const [selectedGame, setSelectedGame] = useState(false);
  const [extended, setExtended] = useState(false);
  const [textExtended, setTextExtended] = useState(false);
  const [hoverState, setHoverState] = useState(
    Array.from({ length: 25 }, () => ({ hovered: false, selected: false }))
  );
  const [isLoading, setIsLoading] = useState(true);

  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Load games from backend
  useEffect(() => {
    const loadGames = async () => {
      try {
        setIsLoading(true);
        const response = await gamesService.getGames({ limit: 100 });
        setAllGames(response.games);
        setShownGames(response.games);
      } catch (error) {
        console.error('Failed to load games:', error);
        // Fallback to local games if backend fails
        setAllGames([]);
        setShownGames([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadGames();
  }, []);

  // Set selected game based on URL parameter
  useEffect(() => {
    const pathParts = location.pathname.split('/');
    const gameId = pathParts[pathParts.length - 1];
    
    if (gameId && allGames.length > 0) {
      const game = allGames.find(g => g.surname === gameId);
      if (game && (!selectedGame || selectedGame.surname !== gameId)) {
        console.log('Setting selected game from URL:', game);
        setSelectedGame(game);
      }
    }
  }, [location.pathname, allGames, selectedGame]);

  // Load user's cart from backend
  useEffect(() => {
    const loadCart = async () => {
      if (user) {
        try {
          const cart = await cartService.getCart();
          setCart(cart.items || []);
          setCartAmount(cart.totalItems || 0);
        } catch (error) {
          console.error('Failed to load cart:', error);
        }
      }
    };

    loadCart();
  }, [user]);

  // Handle game selection for game pages
  useEffect(() => {
    if (location.pathname !== "/react-ecommerce-store/browse" && selectedGame === false) {
      const surname = location.pathname.substring(29);
      const currentGame = allGames.find(game => game.surname === surname);
      if (currentGame) {
        setSelectedGame(currentGame);
      } else {
        setSelectedGame(templateGame);
      }
    }
  }, [location.pathname, allGames, selectedGame]);

  // Navigation handlers
  async function handleBrowse() {
    setExtended(false);
    setTextExtended(false);
    setCartDisplayed(false);
    let newHoverState = [...hoverState];
    if (newHoverState[21]) {
      newHoverState[21].hovered = false;
    }
    setHoverState(newHoverState);
    navigate('/react-ecommerce-store/browse');
  }

  const handleHome = () => {
    setExtended(false);
    setTextExtended(false);
    setCartDisplayed(false);
    let newHoverState = [...hoverState];
    if (newHoverState[21]) {
      newHoverState[21].hovered = false;
    }
    setHoverState(newHoverState);
    navigate('/react-ecommerce-store/browse');
  }

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setSearching(false);
  }

  const handleSearchSubmit = async (e) => {
    setCurrentFilter("none");
    e.preventDefault();
    setSearching(true);

    if (location.pathname !== "/react-ecommerce-store/browse") {
      navigate('/react-ecommerce-store/browse');
    }
  }

  const handleSelect = (e) => {
    setCurrentFilter(filterNames[e.target.id - 8]);
  }

  const handleSelectGame = (e) => {
    if (e.target.tagName === "BUTTON") {
      return;
    } else if (e.target.classList[0] !== "AddToCart_addToCart__zbJPe") {
      const gameIndex = parseInt(e.target.parentNode.id);
      const selectedGame = allGames[gameIndex];
      if (selectedGame && selectedGame.surname) {
        setSelectedGame(selectedGame);
        navigate(`/react-ecommerce-store/games/${selectedGame.surname}`);
      }
    }
  }

  const handleLike = async (e) => {
    if (!user) {
      navigate('/react-ecommerce-store/login');
      return;
    }

    try {
      const gameIndex = parseInt(e.target.id);
      const game = allGames[gameIndex];
      
      if (!game || !game._id) {
        console.error('Game not found or missing ID');
        return;
      }

      // Toggle like status locally
      let handledLike = allGames.map((g, i) => {
        if (i === gameIndex) {
          g.isLiked = !g.isLiked;
          return g;
        } else {
          return g;
        }
      });

      setAllGames(handledLike);

      // TODO: Add wishlist API call here when backend supports it
      // await wishlistService.toggleWishlist(game._id);
    } catch (error) {
      console.error('Failed to toggle like:', error);
    }
  }

  const clearFilter = () => {
    setCurrentFilter("none");
    setSearch("");
    setReviewDisplay(false);
  }

  const openGamePage = (e) => {
    setCartDisplayed(false);
    let selectedGameSurname = e.target.id;
    navigate(`/react-ecommerce-store/games/${selectedGameSurname}`);
  }

  const handleHover = (e) => {
    if (!hoverState[e.target.id] || hoverState[e.target.id].selected) {
      return;
    }

    let newHoverState = hoverState.map((element, i) => {
      if (e.target.id === i) {
        element.hovered = !element.hovered;
        return element;
      } else {
        return element;
      }
    });

    setHoverState(newHoverState);
  }

  const handleHoverGame = (e) => {
    let handledHoveredGame = allGames.map((game, i) => {
      if (e.target.id === i) {
        game.isHovered = !game.isHovered;
        return game;
      } else {
        return game;
      }
    });

    setAllGames(handledHoveredGame);
  }

  const handleAddToCart = async (e) => {
    console.log('Add to cart clicked, user:', user);
    
    if (!user) {
      console.log('No user, redirecting to login');
      navigate('/react-ecommerce-store/login');
      return;
    }

    try {
      const gameIndex = parseInt(e.target.id);
      const game = allGames[gameIndex];
      
      console.log('Adding to cart:', { gameIndex, game, gameId: game?._id, user: user });
      
      if (!game || !game._id) {
        console.error('Game not found or missing ID:', game);
        return;
      }

      console.log('Calling cartService.addToCart with:', game._id);
      const response = await cartService.addToCart(game._id, 1);
      console.log('Cart service response:', response);
      
      // Update local state
      console.log('Getting updated cart...');
      const updatedCart = await cartService.getCart();
      console.log('Updated cart:', updatedCart);
      
      if (updatedCart && updatedCart.items) {
        setCart(updatedCart.items);
        setCartAmount(updatedCart.totalItems || 0);
        console.log('Cart state updated:', updatedCart.items.length, 'items');
      } else {
        console.log('No cart items found in response');
      }

      // Update game inCart status
      let handledAddedGame = allGames.map((g, i) => {
        if (i === gameIndex) {
          g.inCart = true;
          return g;
        } else {
          return g;
        }
      });
      setAllGames(handledAddedGame);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      alert('Failed to add to cart: ' + error.message);
    }
  }

  const clearCart = async () => {
    if (!user) return;

    try {
      await cartService.clearCart();
      setCart([]);
      setCartAmount(0);
      
      const defaultGames = allGames.map((game, i) => {
        game.inCart = false;
        game.isHovered = false;
        return game;
      });
      setAllGames(defaultGames);
      
      let newHoverState = [...hoverState];
      if (newHoverState[21]) {
        newHoverState[21].hovered = false;
      }
      setHoverState(newHoverState);
    } catch (error) {
      console.error('Failed to clear cart:', error);
    }
  }

  const handleRemoveFromCart = async (e) => {
    if (!user) return;

    try {
      const gameId = e.target.id;
      await cartService.removeFromCart(gameId);
      
      // Update local state
      const updatedCart = await cartService.getCart();
      setCart(updatedCart.items || []);
      setCartAmount(updatedCart.totalItems || 0);

      // Update game inCart status
      let newAllGames = allGames.map((game, i) => {
        if (game._id === gameId) {
          game.inCart = false;
          game.isHovered = false;
          return game;
        } else {
          return game;
        }
      });
      setAllGames(newAllGames);
      
      let newHoverState = [...hoverState];
      if (newHoverState[21]) {
        newHoverState[21].hovered = false;
      }
      setHoverState(newHoverState);
    } catch (error) {
      console.error('Failed to remove from cart:', error);
    }
  }

  useEffect(() => {
    if (location.pathname === "/react-ecommerce-store/") {
      setBrowsing(false);
    } else {
      setBrowsing(true);
    }

    if (location.pathname !== "/react-ecommerce-store/browse") {
      document.body.style.overflow = "hidden";
    } else if (location.pathname === "/react-ecommerce-store/browse") {
      document.body.style.overflow = "scroll";
    }
  }, [location.pathname]);

  const handleOpenCart = () => {
    setCartDisplayed(true);
  }

  const handleCloseCart = () => {
    setCartDisplayed(false);
  }

  useEffect(() => {
    if (cartDisplayed) {
      document.body.style.overflow = "hidden !important";
    } else {
      document.body.style.overflow = "scroll !important";
    }
  }, [cartDisplayed]);

  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: '#1A1A1A',
        color: '#fff'
      }}>
        <div>Loading games...</div>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <Routes key="/react-ecommerce-store/browse" location={location}>
        <Route path="/" element={<Navigate to="/react-ecommerce-store/browse" replace />} />
        <Route path="/react-ecommerce-store/" element={<Navigate to="/react-ecommerce-store/browse" replace />} />
        <Route path="/react-ecommerce-store/browse" element={<Browse
          cart={cart}
          cartAmount={cartAmount}
          handleHover={handleHover}
          handleSelect={handleSelect}
          hoverState={hoverState}
          currentFilter={currentFilter}
          shownGames={shownGames}
          setShownGames={setShownGames}
          clearFilter={clearFilter}
          reviewDisplay={reviewDisplay}
          setReviewDisplay={setReviewDisplay}
          allGames={allGames}
          setAllGames={setAllGames}
          handleLike={handleLike}
          handleHoverGame={handleHoverGame}
          handleAddToCart={handleAddToCart}
          handleSelectGame={handleSelectGame}
          handleSearch={handleSearch}
          handleSearchSubmit={handleSearchSubmit}
          search={search}
          searching={searching}
          browsing={browsing}
          handleBrowse={handleBrowse}
          handleHome={handleHome}
          cartDisplayed={cartDisplayed}
          handleOpenCart={handleOpenCart}
          handleCloseCart={handleCloseCart}
          clearCart={clearCart}
          handleRemoveFromCart={handleRemoveFromCart}
          setHoverState={setHoverState}
          openGamePage={openGamePage}
        />} />
        <Route path="/react-ecommerce-store/games/:gameId" element={<GamePage
          cart={cart}
          cartAmount={cartAmount}
          handleHover={handleHover}
          hoverState={hoverState}
          handleLike={handleLike}
          handleAddToCart={handleAddToCart}
          handleSelectGame={handleSelectGame}
          selectedGame={selectedGame}
          setSelectedGame={setSelectedGame}
          handleSearch={handleSearch}
          handleSearchSubmit={handleSearchSubmit}
          search={search}
          searching={searching}
          browsing={browsing}
          handleBrowse={handleBrowse}
          handleHome={handleHome}
          setHoverState={setHoverState}
          allGames={allGames}
          extended={extended}
          setExtended={setExtended}
          textExtended={textExtended}
          setTextExtended={setTextExtended}
          cartDisplayed={cartDisplayed}
          handleOpenCart={handleOpenCart}
          handleCloseCart={handleCloseCart}
          clearCart={clearCart}
          handleRemoveFromCart={handleRemoveFromCart}
          openGamePage={openGamePage}
        />} />
        <Route path="/react-ecommerce-store/login" element={<Login />} />
        <Route path="/react-ecommerce-store/create-account" element={<CreateAccount />} />
        <Route path="/react-ecommerce-store/admin" element={<AdminDashboard />} />
        <Route path="/react-ecommerce-store/add-game" element={<AddGame />} />
        <Route path="/react-ecommerce-store/checkout" element={<Checkout 
          cart={cart}
          cartAmount={cartAmount}
          clearCart={clearCart}
        />} />
        <Route path="*" element={<NotFound
          cartDisplayed={cartDisplayed}
          handleCloseCart={handleCloseCart}
          handleOpenCart={handleOpenCart}
          cartAmount={cartAmount}
          clearCart={clearCart}
          hoverState={hoverState}
          handleHome={handleHome}
          handleHover={handleHover}
          cart={cart}
          browsing={browsing}
          search={search}
          searching={searching}
          handleSearch={handleSearch}
          handleSearchSubmit={handleSearchSubmit}
          handleBrowse={handleBrowse}
          handleRemoveFromCart={handleRemoveFromCart}
          openGamePage={openGamePage}
        />} />
      </Routes>
    </AnimatePresence>
  );
}

export default AppWithBackend;


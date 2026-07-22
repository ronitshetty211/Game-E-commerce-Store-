import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import NavBar from '../../Components/NavBar/NavBar';
import gamesService from '../../services/gamesService';
import styles from './AddGame.module.css';
import { ReactComponent as Back } from "../../assets/image/left.svg";
import { ReactComponent as Delete } from "../../assets/image/delete.svg";

const AddGame = () => {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [games, setGames] = useState([]);
  const [editingGame, setEditingGame] = useState(null);
  const [hoverState, setHoverState] = useState(
    Array.from({ length: 25 }, () => ({ hovered: false, selected: false }))
  );
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    price: '',
    desc: '',
    genre: '',
    developers: '',
    publishers: '',
    platforms: '',
    release: '',
    rating: '',
    cover: '',
    gameplayImages: []
  });

  useEffect(() => {
    if (!isAdmin()) {
      navigate('/react-ecommerce-store/login');
      return;
    }
    // Load games list is optional here. If editing, fetch the game from backend
    const gameId = new URLSearchParams(location.search).get('id');
    if (gameId) {
      (async () => {
        try {
          const game = await gamesService.getGame(gameId);
          if (game) {
            setEditingGame(game);
            setFormData({
              name: game.name || '',
              surname: game.surname || '',
              price: (game.price != null) ? String(game.price) : '',
              desc: game.desc || '',
              genre: game.genre || '',
              developers: game.developers || '',
              publishers: game.publishers || '',
              platforms: game.platforms || '',
              release: game.release || '',
              rating: (game.rating != null) ? String(game.rating) : '',
              cover: game.cover || '',
              gameplayImages: game.gameplayImages || []
            });
          }
        } catch (error) {
          console.error('Failed to load game for editing:', error);
        }
      })();
    }
  }, [isAdmin, navigate, location.search]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleGameplayImageAdd = () => {
    setFormData({
      ...formData,
      gameplayImages: [...formData.gameplayImages, '']
    });
  };

  const handleGameplayImageChange = (index, value) => {
    const newImages = [...formData.gameplayImages];
    newImages[index] = value;
    setFormData({
      ...formData,
      gameplayImages: newImages
    });
  };

  const handleGameplayImageRemove = (index) => {
    const newImages = formData.gameplayImages.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      gameplayImages: newImages
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    (async () => {
      try {
        if (editingGame && (editingGame._id || editingGame.id)) {
          const id = editingGame._id || editingGame.id;
          const payload = {
            name: formData.name,
            surname: formData.surname,
            price: parseFloat(formData.price),
            desc: formData.desc,
            genre: formData.genre,
            developers: formData.developers,
            publishers: formData.publishers,
            platforms: formData.platforms,
            release: formData.release,
            rating: parseInt(formData.rating, 10),
            cover: formData.cover,
            gameplayImages: formData.gameplayImages || []
          };
          await gamesService.updateGame(id, payload);
        } else {
          const payload = {
            name: formData.name,
            surname: formData.surname,
            price: parseFloat(formData.price),
            desc: formData.desc,
            genre: formData.genre,
            developers: formData.developers,
            publishers: formData.publishers,
            platforms: formData.platforms,
            release: formData.release,
            rating: parseInt(formData.rating, 10),
            cover: formData.cover,
            gameplayImages: formData.gameplayImages || []
          };
          await gamesService.createGame(payload);
        }
        navigate('/react-ecommerce-store/admin');
      } catch (error) {
        console.error('Failed to save game:', error);
        alert('Failed to save game. See console for details.');
      }
    })();
  };

  const handleHover = (e) => {
    if (!hoverState[e.target.id] || hoverState[e.target.id].selected) {
      return;
    }

    let newHoverState = hoverState.map((element, i) => {
      if (e.target.id === i) {
        element.hovered = !element.hovered;
        return element
      } else {
        return element;
      }
    });

    setHoverState(newHoverState);
  };

  const animations = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  if (!isAdmin()) {
    return null;
  }

  return (
    <div className={styles.addGameContainer}>
      <NavBar
        handleHover={handleHover}
        hoverState={hoverState}
        handleBrowse={() => navigate('/react-ecommerce-store/browse')}
        handleHome={() => navigate('/react-ecommerce-store/browse')}
        browsing={true}
        landingPage={false}
        cartAmount={0}
        search=""
        searching={false}
        handleSearch={() => {}}
        handleSearchSubmit={() => {}}
        handleOpenCart={() => {}}
      />

      <div className={styles.addGameContent}>
        <div className={styles.pageHeader}>
          <button 
            className={styles.backButton}
            onClick={() => navigate('/react-ecommerce-store/admin')}
          >
            <Back className={styles.backIcon} />
            Back to Admin Dashboard
          </button>
          <h1>{editingGame ? 'Edit Game' : 'Add New Game'}</h1>
          <p>{editingGame ? 'Update game information' : 'Create a new game for the store'}</p>
        </div>

        <motion.div 
          className={styles.formContainer}
          variants={animations}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <form onSubmit={handleSubmit} className={styles.gameForm}>
            <div className={styles.formSection}>
              <h2>Basic Information</h2>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label>Game Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter game name"
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>URL Slug</label>
                  <input
                    type="text"
                    name="surname"
                    value={formData.surname}
                    onChange={handleInputChange}
                    placeholder="game-url-slug"
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Genre</label>
                  <select
                    name="genre"
                    value={formData.genre}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Genre</option>
                    <option value="Action">Action</option>
                    <option value="Strategy">Strategy</option>
                    <option value="RPG">RPG</option>
                    <option value="Shooter">Shooter</option>
                    <option value="Adventure">Adventure</option>
                    <option value="Puzzle">Puzzle</option>
                    <option value="Racing">Racing</option>
                    <option value="Sports">Sports</option>
                  </select>
                </div>
                <div className={styles.inputGroup}>
                  <label>Rating (0-100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    name="rating"
                    value={formData.rating}
                    onChange={handleInputChange}
                    placeholder="85"
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Cover Image URL</label>
                  <input
                    type="url"
                    name="cover"
                    value={formData.cover}
                    onChange={handleInputChange}
                    placeholder="https://example.com/cover.jpg"
                    required
                  />
                </div>
              </div>
            </div>

            <div className={styles.formSection}>
              <h2>Description</h2>
              <div className={styles.inputGroup}>
                <label>Game Description</label>
                <textarea
                  name="desc"
                  value={formData.desc}
                  onChange={handleInputChange}
                  rows="6"
                  placeholder="Enter detailed game description..."
                  required
                />
              </div>
            </div>

            <div className={styles.formSection}>
              <h2>Game Details</h2>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label>Developers</label>
                  <input
                    type="text"
                    name="developers"
                    value={formData.developers}
                    onChange={handleInputChange}
                    placeholder="Developer Studio"
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Publishers</label>
                  <input
                    type="text"
                    name="publishers"
                    value={formData.publishers}
                    onChange={handleInputChange}
                    placeholder="Publisher Company"
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Platforms</label>
                  <input
                    type="text"
                    name="platforms"
                    value={formData.platforms}
                    onChange={handleInputChange}
                    placeholder="PC, PS5, Xbox"
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Release Date</label>
                  <input
                    type="text"
                    name="release"
                    value={formData.release}
                    onChange={handleInputChange}
                    placeholder="January 1, 2024"
                    required
                  />
                </div>
              </div>
            </div>

            <div className={styles.formSection}>
              <h2>Gameplay Images</h2>
              <div className={styles.gameplaySection}>
                {formData.gameplayImages.map((image, index) => (
                  <div key={index} className={styles.gameplayImageRow}>
                    <div className={styles.imageInputContainer}>
                      <input
                        type="url"
                        placeholder="Enter gameplay image URL"
                        value={image}
                        onChange={(e) => handleGameplayImageChange(index, e.target.value)}
                        className={styles.imageInput}
                      />
                    </div>
                    <button
                      type="button"
                      className={styles.removeImageButton}
                      onClick={() => handleGameplayImageRemove(index)}
                    >
                      <Delete className={styles.deleteIcon} />
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  className={styles.addImageButton}
                  onClick={handleGameplayImageAdd}
                >
                  Add Gameplay Image
                </button>
              </div>
            </div>

            <div className={styles.formActions}>
              <button type="submit" className={styles.saveButton}>
                {editingGame ? 'Update Game' : 'Add Game'}
              </button>
              <button 
                type="button" 
                className={styles.cancelButton}
                onClick={() => navigate('/react-ecommerce-store/admin')}
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AddGame;


import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import NavBar from '../../Components/NavBar/NavBar';
import gamesService from '../../services/gamesService';
import styles from './AdminDashboard.module.css';
import { ReactComponent as Add } from "../../assets/image/add.svg";
import { ReactComponent as Edit } from "../../assets/image/edit.svg";
import { ReactComponent as Delete } from "../../assets/image/delete.svg";

const AdminDashboard = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [games, setGames] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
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
    // Load games from backend via gamesService so admin sees the DB state
    const loadGames = async () => {
      try {
        const resp = await gamesService.getGames();
        // resp.games is {games: [...]}
        setGames(resp.games || []);
      } catch (error) {
        console.error('Failed to load games for admin:', error);
        // Fallback to utils/games for offline/dev
        import('../../utils/games').then(module => {
          setGames(module.default || []);
        });
      }
    };

    loadGames();
  }, [isAdmin, navigate]);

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
            surname: formData.surname || formData.name.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-'),
            price: parseFloat(formData.price),
            desc: formData.desc,
            genre: formData.genre,
            developers: formData.developers,
            publishers: formData.publishers,
            platforms: formData.platforms,
            release: formData.release,
            rating: parseInt(formData.rating, 10),
            cover: formData.cover || '/logo192.png',
            gameplayImages: formData.gameplayImages || []
          };
          await gamesService.updateGame(id, payload);
        } else {
          const payload = {
            name: formData.name,
            surname: formData.surname || formData.name.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-'),
            price: parseFloat(formData.price),
            desc: formData.desc,
            genre: formData.genre,
            developers: formData.developers,
            publishers: formData.publishers,
            platforms: formData.platforms,
            release: formData.release,
            rating: parseInt(formData.rating, 10),
            cover: formData.cover || '/logo192.png',
            gameplayImages: formData.gameplayImages || []
          };
          await gamesService.createGame(payload);
        }

        // Refresh games from backend
        const resp = await gamesService.getGames();
        setGames(resp.games || []);
        setEditingGame(null);
      } catch (error) {
        console.error('Failed to save game to backend:', error);
        alert('Failed to save game. See console for details.');
      }
    })();
    
    setShowAddForm(false);
    setFormData({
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
  };

  const handleEdit = (game) => {
    // navigate to add-game with backend game id for editing
    const id = game._id || game.id;
    navigate(`/react-ecommerce-store/add-game?id=${id}`);
  };

  const handleDelete = (gameId) => {
    if (!window.confirm('Are you sure you want to delete this game?')) return;
    (async () => {
      try {
        // gameId may be _id or numeric id
        const toDelete = games.find(g => g._id === gameId || g.id === gameId);
        const idToDelete = toDelete ? (toDelete._id || toDelete.id) : gameId;
        await gamesService.deleteGame(idToDelete);
        // refresh list
        const resp = await gamesService.getGames();
        setGames(resp.games || []);
      } catch (error) {
        console.error('Failed to delete game:', error);
        alert('Failed to delete game. See console for details.');
      }
    })();
  };

  const handleHover = (e) => {
    // Check if the element exists and has the selected property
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
    <div className={styles.adminContainer}>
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

      <div className={styles.adminContent}>
        <div className={styles.adminHeader}>
          <h1>Admin Dashboard</h1>
          <p>Welcome back, {user?.name}</p>
          <div className={styles.adminActions}>
            <button 
              className={styles.addButton}
              onClick={() => navigate('/react-ecommerce-store/add-game')}
            >
              <Add className={styles.icon} />
              Add New Game
            </button>
            <button 
              className={styles.logoutButton}
              onClick={() => {
                logout();
                navigate('/react-ecommerce-store/browse');
              }}
            >
              Logout
            </button>
          </div>
        </div>

        {showAddForm && (
          <motion.div 
            className={styles.formOverlay}
            variants={animations}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div className={styles.formCard}>
              <h2>{editingGame ? 'Edit Game' : 'Add New Game'}</h2>
              <form onSubmit={handleSubmit}>
                <div className={styles.formGrid}>
                  <div className={styles.inputGroup}>
                    <label>Game Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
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
                      required
                    />
                  </div>
                </div>
                
                <div className={styles.inputGroup}>
                  <label>Description</label>
                  <textarea
                    name="desc"
                    value={formData.desc}
                    onChange={handleInputChange}
                    rows="4"
                    required
                  />
                </div>
                
                <div className={styles.formGrid}>
                  <div className={styles.inputGroup}>
                    <label>Developers</label>
                    <input
                      type="text"
                      name="developers"
                      value={formData.developers}
                      onChange={handleInputChange}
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
                      required
                    />
                  </div>
                </div>

                <div className={styles.inputGroup}>
                  <label>Gameplay Images</label>
                  <div className={styles.gameplayImagesSection}>
                    {formData.gameplayImages.map((image, index) => (
                      <div key={index} className={styles.gameplayImageRow}>
                        <input
                          type="url"
                          placeholder="Enter gameplay image URL"
                          value={image}
                          onChange={(e) => handleGameplayImageChange(index, e.target.value)}
                        />
                        <button
                          type="button"
                          className={styles.removeImageButton}
                          onClick={() => handleGameplayImageRemove(index)}
                        >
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
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingGame(null);
                      setFormData({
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
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}

        <div className={styles.gamesList}>
          <h2>Games Management ({games.length} games)</h2>
          <div className={styles.gamesGrid}>
            {games.map((game, index) => (
              <motion.div 
                key={game._id || game.id || index} 
                className={styles.gameCard}
                variants={animations}
                initial="initial"
                animate="animate"
                whileHover={{ scale: 1.02 }}
              >
                <div className={styles.gameImage}>
                  <img src={game.cover} alt={game.name} />
                </div>
                <div className={styles.gameInfo}>
                  <h3>{game.name}</h3>
                  <p className={styles.gameGenre}>{game.genre}</p>
                  <p className={styles.gamePrice}>${game.price}</p>
                  <p className={styles.gameRating}>Rating: {game.rating}/100</p>
                </div>
                  <div className={styles.gameActions}>
                  <button 
                    className={styles.editButton}
                    onClick={() => handleEdit(game)}
                  >
                    <Edit className={styles.icon} />
                    Edit
                  </button>
                  <button 
                    className={styles.deleteButton}
                    onClick={() => handleDelete(game._id || game.id)}
                  >
                    <Delete className={styles.icon} />
                    Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

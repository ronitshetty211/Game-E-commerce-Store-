import api from './api';

export const gamesService = {
  // Get all games with filtering and pagination
  getGames: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
          queryParams.append(key, params[key]);
        }
      });

      const endpoint = `/games${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await api.get(endpoint);
      
      // Format games data to match frontend expectations
      const formattedGames = response.games.map((game, index) => ({
        ...game,
        id: index,
        _id: game._id, // Ensure _id is preserved
        inCart: false,
        selected: false,
        isHovered: false,
        isLiked: false,
        price: game.price || "0.00",
        rating: parseInt(game.rating) || 0,
        footage: game.footage || [],
        gameplayImages: game.gameplayImages || [],
        cover: game.cover || "/logo192.png"
      }));
      
      return { games: formattedGames };
    } catch (error) {
      throw error;
    }
  },

  // Get single game by ID or surname
  getGame: async (identifier) => {
    try {
      const response = await api.get(`/games/${identifier}`);
      return response.game;
    } catch (error) {
      throw error;
    }
  },

  // Get games by genre
  getGamesByGenre: async (genre, limit = 20) => {
    try {
      const response = await api.get(`/games/genre/${genre}?limit=${limit}`);
      return response.games;
    } catch (error) {
      throw error;
    }
  },

  // Search games
  searchGames: async (query, limit = 20) => {
    try {
      const response = await api.get(`/games/search/${encodeURIComponent(query)}?limit=${limit}`);
      return response.games;
    } catch (error) {
      throw error;
    }
  },

  // Get featured games
  getFeaturedGames: async (limit = 10) => {
    try {
      const response = await api.get(`/games/featured/list?limit=${limit}`);
      return response.games;
    } catch (error) {
      throw error;
    }
  },

  // Get trending games
  getTrendingGames: async (limit = 10) => {
    try {
      const response = await api.get(`/games/trending/list?limit=${limit}`);
      return response.games;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Create new game
  createGame: async (gameData) => {
    try {
      const response = await api.post('/games', gameData);
      return response.game;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Update game
  updateGame: async (gameId, gameData) => {
    try {
      const response = await api.put(`/games/${gameId}`, gameData);
      return response.game;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Delete game
  deleteGame: async (gameId) => {
    try {
      const response = await api.delete(`/games/${gameId}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Admin: Toggle game availability
  toggleGameAvailability: async (gameId) => {
    try {
      const response = await api.patch(`/games/${gameId}/toggle-availability`);
      return response.game;
    } catch (error) {
      throw error;
    }
  },
};

export default gamesService;


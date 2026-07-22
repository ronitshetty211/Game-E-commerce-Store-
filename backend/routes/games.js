const express = require('express');
const Game = require('../models/Game');
const { authenticateToken, requireAdmin, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Get all games with filtering, searching, and sorting
router.get('/', optionalAuth, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      genre,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      minPrice,
      maxPrice,
      minRating,
      featured
    } = req.query;

    // Build query
    let query = { isAvailable: true };

    // Genre filter
    if (genre && genre !== 'all') {
      query.genre = genre;
    }

    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { desc: { $regex: search, $options: 'i' } },
        { genre: { $regex: search, $options: 'i' } }
      ];
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    // Rating filter
    if (minRating) {
      query.rating = { $gte: parseFloat(minRating) };
    }

    // Featured filter
    if (featured === 'true') {
      query.featured = true;
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query
    const games = await Game.find(query)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean();

    // Get total count for pagination
    const total = await Game.countDocuments(query);

    res.json({
      games,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get games error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single game by ID or surname
router.get('/:identifier', optionalAuth, async (req, res) => {
  try {
    const { identifier } = req.params;
    
    // Try to find by ObjectId first, then by surname
    let game;
    if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
      game = await Game.findById(identifier);
    } else {
      game = await Game.findOne({ surname: identifier });
    }

    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    res.json({ game });
  } catch (error) {
    console.error('Get game error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get games by genre
router.get('/genre/:genre', optionalAuth, async (req, res) => {
  try {
    const { genre } = req.params;
    const { limit = 20 } = req.query;

    const games = await Game.find({ 
      genre: genre,
      isAvailable: true 
    })
    .limit(parseInt(limit))
    .sort({ rating: -1 });

    res.json({ games });
  } catch (error) {
    console.error('Get games by genre error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Search games
router.get('/search/:query', optionalAuth, async (req, res) => {
  try {
    const { query } = req.params;
    const { limit = 20 } = req.query;

    const games = await Game.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { desc: { $regex: query, $options: 'i' } },
        { genre: { $regex: query, $options: 'i' } }
      ],
      isAvailable: true
    })
    .limit(parseInt(limit))
    .sort({ rating: -1 });

    res.json({ games });
  } catch (error) {
    console.error('Search games error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get featured games
router.get('/featured/list', optionalAuth, async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const games = await Game.find({ 
      featured: true,
      isAvailable: true 
    })
    .limit(parseInt(limit))
    .sort({ rating: -1 });

    res.json({ games });
  } catch (error) {
    console.error('Get featured games error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get trending games (highest rated)
router.get('/trending/list', optionalAuth, async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const games = await Game.find({ 
      isAvailable: true 
    })
    .sort({ rating: -1 })
    .limit(parseInt(limit));

    res.json({ games });
  } catch (error) {
    console.error('Get trending games error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin routes for game management
// Create new game (Admin only)
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const gameData = req.body;

    // Validate required fields
    const requiredFields = ['name', 'surname', 'price', 'desc', 'genre', 'developers', 'publishers', 'platforms', 'release', 'rating', 'cover'];
    for (const field of requiredFields) {
      if (!gameData[field]) {
        return res.status(400).json({ message: `${field} is required` });
      }
    }

    // Check if surname already exists
    const existingGame = await Game.findOne({ surname: gameData.surname });
    if (existingGame) {
      return res.status(400).json({ message: 'Game with this URL slug already exists' });
    }

    const game = new Game(gameData);
    await game.save();

    res.status(201).json({
      message: 'Game created successfully',
      game
    });
  } catch (error) {
    console.error('Create game error:', error);
    if (error.code === 11000) {
      res.status(400).json({ message: 'Game with this URL slug already exists' });
    } else {
      res.status(500).json({ message: 'Server error' });
    }
  }
});

// Update game (Admin only)
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const game = await Game.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    res.json({
      message: 'Game updated successfully',
      game
    });
  } catch (error) {
    console.error('Update game error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete game (Admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const game = await Game.findByIdAndDelete(id);
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    res.json({ message: 'Game deleted successfully' });
  } catch (error) {
    console.error('Delete game error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Toggle game availability (Admin only)
router.patch('/:id/toggle-availability', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const game = await Game.findById(id);
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    game.isAvailable = !game.isAvailable;
    await game.save();

    res.json({
      message: `Game ${game.isAvailable ? 'enabled' : 'disabled'} successfully`,
      game
    });
  } catch (error) {
    console.error('Toggle availability error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;



const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  surname: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  desc: {
    type: String,
    required: true,
    maxlength: 2000
  },
  genre: {
    type: String,
    required: true,
    enum: ['Action', 'Strategy', 'RPG', 'Shooter', 'Adventure', 'Puzzle', 'Racing', 'Sports', 'Platformer', 'Metroidvania', 'Simulation', 'Sandbox', 'Party', 'Horror', 'Fighting', 'Stealth', 'Survival', 'MMO', 'MOBA', 'Battle Royale']
  },
  developers: {
    type: String,
    required: true,
    trim: true
  },
  publishers: {
    type: String,
    required: true,
    trim: true
  },
  platforms: {
    type: String,
    required: true,
    trim: true
  },
  release: {
    type: String,
    required: true,
    trim: true
  },
  rating: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  cover: {
    type: String,
    required: true,
    trim: true
  },
  footage: [{
    type: String,
    trim: true
  }],
  gameplayImages: [{
    type: String,
    trim: true
  }],
  link: {
    type: String,
    trim: true
  },
  // Game status
  inCart: {
    type: Boolean,
    default: false
  },
  selected: {
    type: Boolean,
    default: false
  },
  isHovered: {
    type: Boolean,
    default: false
  },
  isLiked: {
    type: Boolean,
    default: false
  },
  // Inventory management
  stock: {
    type: Number,
    default: 0,
    min: 0
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  // SEO and metadata
  tags: [{
    type: String,
    trim: true
  }],
  featured: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update timestamp on save
gameSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for search functionality
gameSchema.index({ name: 'text', desc: 'text', genre: 'text' });

module.exports = mongoose.model('Game', gameSchema);


# Game Store Backend API

A comprehensive backend API for the Game Store e-commerce application built with Node.js, Express.js, and MongoDB.

## 🚀 Features

### Authentication & Authorization
- User registration and login
- JWT-based authentication
- Admin role management
- Password hashing with bcrypt

### Game Management
- CRUD operations for games
- Game filtering and searching
- Genre-based categorization
- Featured games system
- Inventory management

### Shopping Cart
- Add/remove items from cart
- Quantity management
- Cart persistence across sessions
- Real-time cart calculations

### Order Management
- Order creation and tracking
- Order status updates
- Payment status tracking
- Order history for users

### Admin Dashboard
- User management
- Game management
- Order management
- Analytics and statistics

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/game-store
   JWT_SECRET=your-super-secret-jwt-key
   CORS_ORIGIN=http://localhost:3000
   ```

3. **Start MongoDB:**
   Make sure MongoDB is running on your system.

4. **Run the server:**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password
- `GET /api/auth/verify` - Verify token

### Games
- `GET /api/games` - Get all games (with filtering)
- `GET /api/games/:id` - Get single game
- `GET /api/games/genre/:genre` - Get games by genre
- `GET /api/games/search/:query` - Search games
- `GET /api/games/featured/list` - Get featured games
- `GET /api/games/trending/list` - Get trending games
- `POST /api/games` - Create game (Admin)
- `PUT /api/games/:id` - Update game (Admin)
- `DELETE /api/games/:id` - Delete game (Admin)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update item quantity
- `DELETE /api/cart/remove` - Remove item from cart
- `DELETE /api/cart/clear` - Clear entire cart
- `GET /api/cart/count` - Get cart item count
- `GET /api/cart/total` - Calculate cart total

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `PATCH /api/orders/:id/status` - Update order status (Admin)
- `PATCH /api/orders/:id/cancel` - Cancel order
- `GET /api/orders/admin/all` - Get all orders (Admin)
- `GET /api/orders/admin/stats` - Get order statistics (Admin)

### Admin
- `GET /api/admin/dashboard` - Get dashboard stats
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get single user
- `PATCH /api/admin/users/:id/status` - Update user status
- `PATCH /api/admin/users/:id/role` - Update user role
- `DELETE /api/admin/users/:id` - Delete user
- `POST /api/admin/games/bulk` - Bulk game operations
- `GET /api/admin/stats` - Get system statistics

## 🔧 Configuration

### Environment Variables
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment mode
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT secret key
- `CORS_ORIGIN` - CORS allowed origin

### MongoDB Collections
- `users` - User accounts and profiles
- `games` - Game catalog
- `carts` - Shopping carts
- `orders` - Order records

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control
- Input validation and sanitization
- CORS configuration
- Error handling middleware

## 📊 Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user/admin),
  isActive: Boolean,
  wishlist: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

### Game Model
```javascript
{
  name: String,
  surname: String (unique),
  price: Number,
  desc: String,
  genre: String,
  developers: String,
  publishers: String,
  platforms: String,
  release: String,
  rating: Number,
  cover: String,
  footage: [String],
  gameplayImages: [String],
  stock: Number,
  isAvailable: Boolean,
  featured: Boolean,
  tags: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Cart Model
```javascript
{
  user: ObjectId,
  items: [{
    game: ObjectId,
    quantity: Number,
    addedAt: Date
  }],
  totalAmount: Number,
  totalItems: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Order Model
```javascript
{
  user: ObjectId,
  orderNumber: String (unique),
  items: [{
    game: ObjectId,
    name: String,
    price: Number,
    quantity: Number
  }],
  totalAmount: Number,
  totalItems: Number,
  status: String,
  paymentStatus: String,
  paymentMethod: String,
  shippingAddress: Object,
  billingAddress: Object,
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🚀 Getting Started

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **The API will be available at:**
   ```
   http://localhost:5000
   ```

3. **Test the API:**
   ```bash
   curl http://localhost:5000
   ```

## 📝 Notes

- All admin routes require authentication and admin role
- JWT tokens expire after 7 days
- Passwords are hashed using bcrypt with salt rounds of 10
- MongoDB indexes are created for optimal performance
- Error handling is implemented for all routes
- CORS is configured for frontend integration



# 🎮 Game Store - Complete Setup Guide

## 🚀 Quick Start (Both Frontend & Backend)

### **Prerequisites:**
- ✅ Node.js (v14 or higher)
- ✅ MongoDB (v4.4 or higher)
- ✅ npm or yarn

---

## **Step 1: Start MongoDB**
```bash
# Make sure MongoDB is running
# On Windows, if installed as service, it should start automatically
# Or start manually:
mongod
```

---

## **Step 2: Setup Backend**

### **1. Navigate to backend directory:**
```bash
cd backend
```

### **2. Install dependencies:**
```bash
npm install
```

### **3. Create environment file:**
Create `.env` file in `backend` folder:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/game-store
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
CORS_ORIGIN=http://localhost:3000
```

### **4. Import games and create admin user:**
```bash
node migrateGames.js
```

### **5. Start backend server:**
```bash
node server.js
```

**✅ Backend will be running at: `http://localhost:5000`**

---

## **Step 3: Setup Frontend**

### **1. Navigate to main project directory:**
```bash
cd ..
```

### **2. Install dependencies (if not already done):**
```bash
npm install
```

### **3. Start frontend:**
```bash
npm start
```

**✅ Frontend will be running at: `http://localhost:3000`**

---

## **🎯 Test Your Application**

### **1. Create Account:**
- Go to `http://localhost:3000`
- Click "Create Account"
- Register a new user

### **2. Login as Admin:**
- Email: `admin@gamestore.com`
- Password: `admin123`
- Access admin dashboard

### **3. Test Features:**
- ✅ Browse games (from MongoDB)
- ✅ Search and filter games
- ✅ Add games to cart
- ✅ Create orders
- ✅ Admin game management

---

## **🔧 Troubleshooting**

### **Backend Issues:**
```bash
# If backend fails to start:
cd backend
npm install
node server.js
```

### **Frontend Issues:**
```bash
# If frontend fails to start:
npm install
npm start
```

### **MongoDB Issues:**
```bash
# Check if MongoDB is running:
# Windows: Check Services
# Or start manually: mongod
```

### **Port Conflicts:**
- Backend: Change PORT in `backend/.env`
- Frontend: Change port in `package.json` scripts

---

## **📊 Database Features Implemented**

### **✅ User Authentication:**
- User registration & login
- JWT token authentication
- Admin role management
- Password hashing

### **✅ Game Management:**
- Store all game data in MongoDB
- Browse games from database
- Filter by genre, price, rating
- Search games by name/keyword
- Admin CRUD operations
- Game inventory management

### **✅ Shopping Cart:**
- Add/remove games from cart
- Cart persistence per user
- Quantity management
- Real-time cart calculations

### **✅ Order Management:**
- Order creation and tracking
- Order status updates
- Payment status tracking
- Order history

### **✅ Admin Dashboard:**
- User management
- Game management
- Order management
- Analytics and statistics

---

## **🎨 Visual Design Preserved**

- ✅ **Same colors and theme**
- ✅ **Same animations and transitions**
- ✅ **Same layout and styling**
- ✅ **Same user experience**
- ✅ **All CSS modules unchanged**

---

## **📱 API Endpoints Available**

### **Authentication:**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### **Games:**
- `GET /api/games` - Get all games (with filtering)
- `GET /api/games/:id` - Get single game
- `GET /api/games/genre/:genre` - Get games by genre
- `GET /api/games/search/:query` - Search games

### **Cart:**
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update item quantity
- `DELETE /api/cart/remove` - Remove item

### **Orders:**
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get single order

### **Admin:**
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/users` - User management
- `GET /api/admin/stats` - System statistics

---

## **🔐 Default Admin Credentials**

- **Email:** `admin@gamestore.com`
- **Password:** `admin123`
- **Role:** Admin

---

## **📝 Environment Variables**

### **Backend (.env):**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/game-store
JWT_SECRET=your-super-secret-jwt-key
CORS_ORIGIN=http://localhost:3000
```

---

## **🎉 Success!**

Your Game Store now has:
- ✅ **Full MongoDB integration**
- ✅ **User authentication with JWT**
- ✅ **Shopping cart with persistence**
- ✅ **Order management system**
- ✅ **Admin dashboard**
- ✅ **Same beautiful design**
- ✅ **All features working with database**

**Happy coding! 🎮✨



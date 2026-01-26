# CurveAura Backend - MySQL Version

## Project Structure

```
backend/
├── config/
│   └── database.js          # MySQL/Sequelize configuration
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── models/
│   ├── User.js              # User model
│   └── Outfit.js            # Outfit model
├── routes/
│   ├── auth.js              # Authentication endpoints
│   └── outfits.js           # Outfit endpoints
├── .env                     # Environment variables
├── package.json             # Dependencies
└── server.js                # Main server file
```

## Prerequisites

1. **Node.js** - v14 or higher
2. **MySQL** - v5.7 or higher
3. **npm** - v6 or higher

## Setup Instructions

### 1. Create MySQL Database

Open MySQL and run:

```sql
CREATE DATABASE curveaura;
USE curveaura;
```

### 2. Install Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Update `.env` file with your MySQL credentials:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=curveaura
DB_PORT=3306
JWT_SECRET=your_jwt_secret_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

### 4. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication

**Sign Up**
- **POST** `/api/auth/signup`
- Body: `{ username, email, password, confirmPassword }`

**Login**
- **POST** `/api/auth/login`
- Body: `{ username, password }`
- Returns: JWT token

### Outfits

**Get All Outfits**
- **GET** `/api/outfits`

**Get Outfit by ID**
- **GET** `/api/outfits/:id`

**Create Outfit** (Protected)
- **POST** `/api/outfits`
- Headers: `Authorization: Bearer <token>`
- Body: Outfit data

**Update Outfit** (Protected)
- **PUT** `/api/outfits/:id`
- Headers: `Authorization: Bearer <token>`

**Delete Outfit** (Protected)
- **DELETE** `/api/outfits/:id`
- Headers: `Authorization: Bearer <token>`

## Database Tables

### Users Table
- `id` - Primary Key (Auto Increment)
- `username` - String, Unique
- `email` - String, Unique
- `password` - String (Hashed)
- `createdAt` - Timestamp
- `updatedAt` - Timestamp

### Outfits Table
- `id` - Primary Key
- `name` - String
- `occasion` - ENUM (casual, formal, party, business, wedding)
- `season` - ENUM (all, spring, summer, fall, winter)
- `type` - ENUM (dress, suit, casual-wear, ethnic, sportswear)
- `color` - ENUM (black, white, red, blue, green, multi, all)
- `gender` - ENUM (women, men, unisex)
- `image` - TEXT
- `products` - JSON
- `createdAt` - Timestamp
- `updatedAt` - Timestamp

## Technology Stack

- **Express.js** - Web framework
- **Sequelize** - ORM for MySQL
- **MySQL2** - MySQL driver
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **dotenv** - Environment variable management
- **cors** - Cross-Origin Resource Sharing

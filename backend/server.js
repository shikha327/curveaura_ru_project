require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const authRoutes = require('./routes/auth');
const outfitRoutes = require('./routes/outfits');
const accountRoutes = require('./routes/account');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/outfits', outfitRoutes);
app.use('/api/account', accountRoutes);

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'Backend is running' });
});

// Sync database and start server
const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: false })
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(err => console.log('Database sync error:', err));

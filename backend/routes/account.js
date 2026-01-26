const express = require('express');
const router = express.Router();
const UserProfile = require('../models/UserProfile');
const Wishlist = require('../models/Wishlist');
const Favorite = require('../models/Favorite');
const RecentSearch = require('../models/RecentSearch');
const Order = require('../models/Order');
const authMiddleware = require('../middleware/auth');

// Get user profile
router.get('/profile', authMiddleware, async (req, res) => {
    try {
        const profile = await UserProfile.findOne({ where: { userId: req.user.userId } });
        res.json(profile || { userId: req.user.userId });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Update user profile
router.put('/profile', authMiddleware, async (req, res) => {
    try {
        const { avatarUrl, bio, phoneNumber, address } = req.body;
        const [profile] = await UserProfile.findOrCreate({
            where: { userId: req.user.userId },
            defaults: { userId: req.user.userId }
        });
        await profile.update({ avatarUrl, bio, phoneNumber, address });
        res.json(profile);
    } catch (err) {
        res.status(400).json({ message: 'Error updating profile', error: err.message });
    }
});

// Add to wishlist
router.post('/wishlist', authMiddleware, async (req, res) => {
    try {
        const { outfitId } = req.body;
        const wishlist = await Wishlist.create({ userId: req.user.userId, outfitId });
        res.status(201).json(wishlist);
    } catch (err) {
        res.status(400).json({ message: 'Error adding to wishlist', error: err.message });
    }
});

// Get wishlist
router.get('/wishlist', authMiddleware, async (req, res) => {
    try {
        const wishlist = await Wishlist.findAll({ where: { userId: req.user.userId } });
        res.json(wishlist);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Remove from wishlist
router.delete('/wishlist/:outfitId', authMiddleware, async (req, res) => {
    try {
        await Wishlist.destroy({ where: { userId: req.user.userId, outfitId: req.params.outfitId } });
        res.json({ message: 'Removed from wishlist' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Add to favorites
router.post('/favorites', authMiddleware, async (req, res) => {
    try {
        const { outfitId } = req.body;
        const favorite = await Favorite.create({ userId: req.user.userId, outfitId });
        res.status(201).json(favorite);
    } catch (err) {
        res.status(400).json({ message: 'Error adding to favorites', error: err.message });
    }
});

// Get favorites
router.get('/favorites', authMiddleware, async (req, res) => {
    try {
        const favorites = await Favorite.findAll({ where: { userId: req.user.userId } });
        res.json(favorites);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Remove from favorites
router.delete('/favorites/:outfitId', authMiddleware, async (req, res) => {
    try {
        await Favorite.destroy({ where: { userId: req.user.userId, outfitId: req.params.outfitId } });
        res.json({ message: 'Removed from favorites' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Add recent search
router.post('/recent-search', authMiddleware, async (req, res) => {
    try {
        const { searchQuery, filters } = req.body;
        const search = await RecentSearch.create({ userId: req.user.userId, searchQuery, filters });
        res.status(201).json(search);
    } catch (err) {
        res.status(400).json({ message: 'Error saving search', error: err.message });
    }
});

// Get recent searches
router.get('/recent-search', authMiddleware, async (req, res) => {
    try {
        const searches = await RecentSearch.findAll({ 
            where: { userId: req.user.userId },
            order: [['createdAt', 'DESC']],
            limit: 10
        });
        res.json(searches);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Create order
router.post('/orders', authMiddleware, async (req, res) => {
    try {
        const { outfitId, totalPrice } = req.body;
        const order = await Order.create({ userId: req.user.userId, outfitId, totalPrice });
        res.status(201).json(order);
    } catch (err) {
        res.status(400).json({ message: 'Error creating order', error: err.message });
    }
});

// Get user orders
router.get('/orders', authMiddleware, async (req, res) => {
    try {
        const orders = await Order.findAll({ 
            where: { userId: req.user.userId },
            order: [['createdAt', 'DESC']]
        });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;

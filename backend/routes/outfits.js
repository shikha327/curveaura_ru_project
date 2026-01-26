const express = require('express');
const router = express.Router();
const Outfit = require('../models/Outfit');
const authMiddleware = require('../middleware/auth');

// Get all outfits
router.get('/', async (req, res) => {
    try {
        const outfits = await Outfit.findAll();
        res.json(outfits);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Get outfit by ID
router.get('/:id', async (req, res) => {
    try {
        const outfit = await Outfit.findByPk(req.params.id);
        if (!outfit) {
            return res.status(404).json({ message: 'Outfit not found' });
        }
        res.json(outfit);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Create outfit (protected)
router.post('/', authMiddleware, async (req, res) => {
    try {
        const outfit = await Outfit.create(req.body);
        res.status(201).json(outfit);
    } catch (err) {
        res.status(400).json({ message: 'Error creating outfit', error: err.message });
    }
});

// Update outfit (protected)
router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const outfit = await Outfit.findByPk(req.params.id);
        if (!outfit) {
            return res.status(404).json({ message: 'Outfit not found' });
        }
        await outfit.update(req.body);
        res.json(outfit);
    } catch (err) {
        res.status(400).json({ message: 'Error updating outfit', error: err.message });
    }
});

// Delete outfit (protected)
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const outfit = await Outfit.findByPk(req.params.id);
        if (!outfit) {
            return res.status(404).json({ message: 'Outfit not found' });
        }
        await outfit.destroy();
        res.json({ message: 'Outfit deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;

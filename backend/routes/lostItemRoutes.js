import express from 'express';
import { body, validationResult } from 'express-validator';
import LostItem from '../models/LostItem.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   POST /api/lost-items/create
// @desc    Report a lost item
// @access  Private
router.post('/create', verifyToken, [
    body('itemName').trim().notEmpty().withMessage('Item name is required'),
    body('category').isIn(['Electronics', 'Luggage', 'Documents', 'Jewelry', 'Clothing', 'Accessories', 'Other']).withMessage('Invalid category'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('lostDate').isISO8601().withMessage('Valid lost date is required'),
    body('lostLocation').trim().notEmpty().withMessage('Lost location is required'),
    body('contactInfo').trim().notEmpty().withMessage('Contact info is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const lostItem = new LostItem({
            ...req.body,
            user: req.user._id
        });

        await lostItem.save();

        res.status(201).json({
            success: true,
            message: 'Lost item reported successfully',
            data: lostItem
        });
    } catch (error) {
        console.error('Create lost item error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while reporting lost item'
        });
    }
});

// @route   GET /api/lost-items/user/:userId
// @desc    Get all lost items for a user
// @access  Private
router.get('/user/:userId', verifyToken, async (req, res) => {
    try {
        // Users can only view their own items unless they're admin
        if (req.user._id.toString() !== req.params.userId && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        const lostItems = await LostItem.find({ user: req.params.userId })
            .populate('potentialMatches.foundItem')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            data: lostItems
        });
    } catch (error) {
        console.error('Get user lost items error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching lost items'
        });
    }
});

// @route   GET /api/lost-items/:id
// @desc    Get a single lost item
// @access  Private
router.get('/:id', verifyToken, async (req, res) => {
    try {
        const lostItem = await LostItem.findById(req.params.id)
            .populate('user', 'name email phone')
            .populate('potentialMatches.foundItem');

        if (!lostItem) {
            return res.status(404).json({
                success: false,
                message: 'Lost item not found'
            });
        }

        // Users can only view their own items unless they're admin
        if (lostItem.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        res.json({
            success: true,
            data: lostItem
        });
    } catch (error) {
        console.error('Get lost item error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching lost item'
        });
    }
});

// @route   PUT /api/lost-items/:id
// @desc    Update a lost item
// @access  Private
router.put('/:id', verifyToken, async (req, res) => {
    try {
        const lostItem = await LostItem.findById(req.params.id);

        if (!lostItem) {
            return res.status(404).json({
                success: false,
                message: 'Lost item not found'
            });
        }

        // Users can only update their own items
        if (lostItem.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        const updatedItem = await LostItem.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            message: 'Lost item updated successfully',
            data: updatedItem
        });
    } catch (error) {
        console.error('Update lost item error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating lost item'
        });
    }
});

// @route   DELETE /api/lost-items/:id
// @desc    Delete a lost item
// @access  Private
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        const lostItem = await LostItem.findById(req.params.id);

        if (!lostItem) {
            return res.status(404).json({
                success: false,
                message: 'Lost item not found'
            });
        }

        // Users can only delete their own items
        if (lostItem.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        await LostItem.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: 'Lost item deleted successfully'
        });
    } catch (error) {
        console.error('Delete lost item error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while deleting lost item'
        });
    }
});

export default router;

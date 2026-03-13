import express from 'express';
import { body, validationResult } from 'express-validator';
import FoundItem from '../models/FoundItem.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   POST /api/found-items/create
// @desc    Add a found item (Admin only)
// @access  Private/Admin
router.post('/create', verifyToken, isAdmin, [
    body('itemName').trim().notEmpty().withMessage('Item name is required'),
    body('category').isIn(['Electronics', 'Luggage', 'Documents', 'Jewelry', 'Clothing', 'Accessories', 'Other']).withMessage('Invalid category'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('foundDate').isISO8601().withMessage('Valid found date is required'),
    body('foundLocation').trim().notEmpty().withMessage('Found location is required'),
    body('storageLocation').trim().notEmpty().withMessage('Storage location is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const foundItem = new FoundItem({
            ...req.body,
            addedBy: req.user._id
        });

        await foundItem.save();

        res.status(201).json({
            success: true,
            message: 'Found item added successfully',
            data: foundItem
        });
    } catch (error) {
        console.error('Create found item error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while adding found item'
        });
    }
});

// @route   GET /api/found-items/all
// @desc    Get all found items with optional filters
// @access  Private
router.get('/all', verifyToken, async (req, res) => {
    try {
        const { category, status, search, startDate, endDate } = req.query;

        let query = {};

        // Filter by category
        if (category && category !== 'All') {
            query.category = category;
        }

        // Filter by status
        if (status) {
            query.status = status;
        } else {
            // By default, only show available items to passengers
            if (req.user.role !== 'admin') {
                query.status = 'available';
            }
        }

        // Search in item name and description
        if (search) {
            query.$or = [
                { itemName: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { brand: { $regex: search, $options: 'i' } }
            ];
        }

        // Filter by date range
        if (startDate || endDate) {
            query.foundDate = {};
            if (startDate) query.foundDate.$gte = new Date(startDate);
            if (endDate) query.foundDate.$lte = new Date(endDate);
        }

        const foundItems = await FoundItem.find(query)
            .populate('addedBy', 'name email')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            data: foundItems
        });
    } catch (error) {
        console.error('Get found items error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching found items'
        });
    }
});

// @route   GET /api/found-items/:id
// @desc    Get a single found item
// @access  Private
router.get('/:id', verifyToken, async (req, res) => {
    try {
        const foundItem = await FoundItem.findById(req.params.id)
            .populate('addedBy', 'name email');

        if (!foundItem) {
            return res.status(404).json({
                success: false,
                message: 'Found item not found'
            });
        }

        res.json({
            success: true,
            data: foundItem
        });
    } catch (error) {
        console.error('Get found item error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching found item'
        });
    }
});

// @route   PUT /api/found-items/:id
// @desc    Update a found item (Admin only)
// @access  Private/Admin
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const foundItem = await FoundItem.findById(req.params.id);

        if (!foundItem) {
            return res.status(404).json({
                success: false,
                message: 'Found item not found'
            });
        }

        const updatedItem = await FoundItem.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            message: 'Found item updated successfully',
            data: updatedItem
        });
    } catch (error) {
        console.error('Update found item error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating found item'
        });
    }
});

// @route   DELETE /api/found-items/:id
// @desc    Delete a found item (Admin only)
// @access  Private/Admin
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const foundItem = await FoundItem.findById(req.params.id);

        if (!foundItem) {
            return res.status(404).json({
                success: false,
                message: 'Found item not found'
            });
        }

        await FoundItem.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: 'Found item deleted successfully'
        });
    } catch (error) {
        console.error('Delete found item error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while deleting found item'
        });
    }
});

export default router;

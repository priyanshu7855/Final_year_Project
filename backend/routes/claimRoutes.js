import express from 'express';
import { body, validationResult } from 'express-validator';
import Claim from '../models/Claim.js';
import LostItem from '../models/LostItem.js';
import FoundItem from '../models/FoundItem.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   POST /api/claims/create
// @desc    Create a new claim
// @access  Private
router.post('/create', verifyToken, [
    body('lostItemId').notEmpty().withMessage('Lost item ID is required'),
    body('foundItemId').notEmpty().withMessage('Found item ID is required'),
    body('proofDescription').trim().notEmpty().withMessage('Proof description is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { lostItemId, foundItemId, proofDescription } = req.body;

        // Verify lost item exists and belongs to user
        const lostItem = await LostItem.findById(lostItemId);
        if (!lostItem) {
            return res.status(404).json({
                success: false,
                message: 'Lost item not found'
            });
        }

        if (lostItem.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'You can only claim items you reported as lost'
            });
        }

        // Verify found item exists and is available
        const foundItem = await FoundItem.findById(foundItemId);
        if (!foundItem) {
            return res.status(404).json({
                success: false,
                message: 'Found item not found'
            });
        }

        if (foundItem.status !== 'available') {
            return res.status(400).json({
                success: false,
                message: 'This item is no longer available for claiming'
            });
        }

        // Check if claim already exists
        const existingClaim = await Claim.findOne({
            lostItem: lostItemId,
            foundItem: foundItemId,
            user: req.user._id
        });

        if (existingClaim) {
            return res.status(400).json({
                success: false,
                message: 'You have already submitted a claim for this item'
            });
        }

        // Create claim
        const claim = new Claim({
            lostItem: lostItemId,
            foundItem: foundItemId,
            user: req.user._id,
            proofDescription
        });

        await claim.save();

        // Populate the claim data
        await claim.populate('lostItem foundItem user');

        res.status(201).json({
            success: true,
            message: 'Claim submitted successfully',
            data: claim
        });
    } catch (error) {
        console.error('Create claim error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating claim'
        });
    }
});

// @route   GET /api/claims/user/:userId
// @desc    Get all claims for a user
// @access  Private
router.get('/user/:userId', verifyToken, async (req, res) => {
    try {
        // Users can only view their own claims unless they're admin
        if (req.user._id.toString() !== req.params.userId && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        const claims = await Claim.find({ user: req.params.userId })
            .populate('lostItem')
            .populate('foundItem')
            .populate('reviewedBy', 'name email')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            data: claims
        });
    } catch (error) {
        console.error('Get user claims error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching claims'
        });
    }
});

// @route   GET /api/claims/all
// @desc    Get all claims (Admin only)
// @access  Private/Admin
router.get('/all', verifyToken, isAdmin, async (req, res) => {
    try {
        const { status } = req.query;

        let query = {};
        if (status) {
            query.status = status;
        }

        const claims = await Claim.find(query)
            .populate('lostItem')
            .populate('foundItem')
            .populate('user', 'name email phone')
            .populate('reviewedBy', 'name email')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            data: claims
        });
    } catch (error) {
        console.error('Get all claims error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching claims'
        });
    }
});

// @route   PUT /api/claims/:id/status
// @desc    Update claim status (Admin only)
// @access  Private/Admin
router.put('/:id/status', verifyToken, isAdmin, [
    body('status').isIn(['pending', 'approved', 'rejected']).withMessage('Invalid status'),
    body('adminNotes').optional().trim()
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { status, adminNotes } = req.body;

        const claim = await Claim.findById(req.params.id);
        if (!claim) {
            return res.status(404).json({
                success: false,
                message: 'Claim not found'
            });
        }

        // Update claim
        claim.status = status;
        claim.adminNotes = adminNotes || claim.adminNotes;
        claim.reviewedBy = req.user._id;
        claim.reviewedAt = new Date();

        await claim.save();

        // Update related items
        if (status === 'approved') {
            // Update found item status
            await FoundItem.findByIdAndUpdate(claim.foundItem, {
                status: 'claimed'
            });

            // Update lost item status
            await LostItem.findByIdAndUpdate(claim.lostItem, {
                status: 'claimed'
            });
        }

        await claim.populate('lostItem foundItem user reviewedBy');

        res.json({
            success: true,
            message: `Claim ${status} successfully`,
            data: claim
        });
    } catch (error) {
        console.error('Update claim status error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating claim status'
        });
    }
});

export default router;

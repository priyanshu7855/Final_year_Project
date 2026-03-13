import express from 'express';
import OpenAI from 'openai';
import { body, validationResult } from 'express-validator';
import LostItem from '../models/LostItem.js';
import FoundItem from '../models/FoundItem.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Initialize OpenAI
let openai;
try {
    if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your-openai-api-key-here') {
        openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY
        });
    }
} catch (error) {
    console.warn('⚠️  OpenAI not initialized. AI matching will use fallback method.');
}

// Fallback similarity function (simple keyword matching)
const calculateSimpleSimilarity = (text1, text2) => {
    const words1 = text1.toLowerCase().split(/\s+/);
    const words2 = text2.toLowerCase().split(/\s+/);

    const commonWords = words1.filter(word => words2.includes(word));
    const similarity = (commonWords.length * 2) / (words1.length + words2.length);

    return similarity;
};

// @route   POST /api/matching/find-matches
// @desc    Find potential matches for a lost item using AI
// @access  Private
router.post('/find-matches', verifyToken, [
    body('lostItemId').notEmpty().withMessage('Lost item ID is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { lostItemId } = req.body;

        // Get the lost item
        const lostItem = await LostItem.findById(lostItemId);
        if (!lostItem) {
            return res.status(404).json({
                success: false,
                message: 'Lost item not found'
            });
        }

        // Verify ownership
        if (lostItem.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        // Get all available found items in the same category
        const foundItems = await FoundItem.find({
            category: lostItem.category,
            status: 'available'
        });

        if (foundItems.length === 0) {
            return res.json({
                success: true,
                message: 'No matching items found',
                data: []
            });
        }

        let matches = [];

        // Create description for lost item
        const lostDescription = `${lostItem.itemName} ${lostItem.description} ${lostItem.color || ''} ${lostItem.brand || ''}`.trim();

        if (openai) {
            try {
                // Use OpenAI embeddings for similarity matching
                const lostEmbedding = await openai.embeddings.create({
                    model: "text-embedding-3-small",
                    input: lostDescription
                });

                // Get embeddings for all found items
                const foundDescriptions = foundItems.map(item =>
                    `${item.itemName} ${item.description} ${item.color || ''} ${item.brand || ''}`.trim()
                );

                const foundEmbeddings = await openai.embeddings.create({
                    model: "text-embedding-3-small",
                    input: foundDescriptions
                });

                // Calculate cosine similarity
                const lostVector = lostEmbedding.data[0].embedding;

                matches = foundItems.map((item, index) => {
                    const foundVector = foundEmbeddings.data[index].embedding;

                    // Cosine similarity
                    const dotProduct = lostVector.reduce((sum, val, i) => sum + val * foundVector[i], 0);
                    const magnitudeLost = Math.sqrt(lostVector.reduce((sum, val) => sum + val * val, 0));
                    const magnitudeFound = Math.sqrt(foundVector.reduce((sum, val) => sum + val * val, 0));
                    const similarity = dotProduct / (magnitudeLost * magnitudeFound);

                    return {
                        foundItem: item,
                        similarityScore: Math.round(similarity * 100)
                    };
                });
            } catch (aiError) {
                console.error('OpenAI API error, falling back to simple matching:', aiError.message);
                // Fall back to simple matching
                matches = foundItems.map(item => {
                    const foundDescription = `${item.itemName} ${item.description} ${item.color || ''} ${item.brand || ''}`.trim();
                    const similarity = calculateSimpleSimilarity(lostDescription, foundDescription);

                    return {
                        foundItem: item,
                        similarityScore: Math.round(similarity * 100)
                    };
                });
            }
        } else {
            // Use simple keyword matching as fallback
            matches = foundItems.map(item => {
                const foundDescription = `${item.itemName} ${item.description} ${item.color || ''} ${item.brand || ''}`.trim();
                const similarity = calculateSimpleSimilarity(lostDescription, foundDescription);

                return {
                    foundItem: item,
                    similarityScore: Math.round(similarity * 100)
                };
            });
        }

        // Filter matches with similarity > 30% and sort by score
        matches = matches
            .filter(match => match.similarityScore > 30)
            .sort((a, b) => b.similarityScore - a.similarityScore)
            .slice(0, 10); // Return top 10 matches

        // Update lost item with potential matches
        lostItem.potentialMatches = matches.map(match => ({
            foundItem: match.foundItem._id,
            similarityScore: match.similarityScore,
            matchedAt: new Date()
        }));

        if (matches.length > 0) {
            lostItem.status = 'matched';
        }

        await lostItem.save();

        res.json({
            success: true,
            message: `Found ${matches.length} potential match(es)`,
            data: matches
        });
    } catch (error) {
        console.error('Find matches error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while finding matches'
        });
    }
});

export default router;

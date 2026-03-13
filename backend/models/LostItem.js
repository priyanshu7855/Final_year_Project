import mongoose from 'mongoose';

const lostItemSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    itemName: {
        type: String,
        required: [true, 'Item name is required'],
        trim: true
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: ['Electronics', 'Luggage', 'Documents', 'Jewelry', 'Clothing', 'Accessories', 'Other']
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true
    },
    lostDate: {
        type: Date,
        required: [true, 'Lost date is required']
    },
    lostLocation: {
        type: String,
        required: [true, 'Lost location is required'],
        trim: true
    },
    color: {
        type: String,
        trim: true
    },
    brand: {
        type: String,
        trim: true
    },
    contactInfo: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        enum: ['active', 'matched', 'claimed', 'closed'],
        default: 'active'
    },
    potentialMatches: [{
        foundItem: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'FoundItem'
        },
        similarityScore: Number,
        matchedAt: {
            type: Date,
            default: Date.now
        }
    }],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt timestamp before saving
lostItemSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

const LostItem = mongoose.model('LostItem', lostItemSchema);

export default LostItem;

import mongoose from 'mongoose';

const foundItemSchema = new mongoose.Schema({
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
    foundDate: {
        type: Date,
        required: [true, 'Found date is required']
    },
    foundLocation: {
        type: String,
        required: [true, 'Found location is required'],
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
    storageLocation: {
        type: String,
        required: [true, 'Storage location is required'],
        trim: true
    },
    status: {
        type: String,
        enum: ['available', 'claimed', 'disposed'],
        default: 'available'
    },
    images: [{
        type: String
    }],
    addedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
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
foundItemSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

const FoundItem = mongoose.model('FoundItem', foundItemSchema);

export default FoundItem;

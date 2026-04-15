import mongoose from 'mongoose';

const shopSchema = new mongoose.Schema(
    {
        ownerId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
    
        addressId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Address',
        },
    
        name: {
            type: String,
            required: [true, 'Please add a shop name'],
        },
    
        isActive: {
            type: Boolean,
            default: true,
        },
    },

    {
        timestamps: true,
    }
);

const Shop = mongoose.model('Shop', shopSchema);

export default Shop;
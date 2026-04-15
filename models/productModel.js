import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
    {
        shopId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Shop',
        },
    
        name: {
            type: String,
            required: [true, 'Please add a product name'],
            trim: true,
        },
    
        description: {
            type: String,
            required: [true, 'Please add a product description'],
        },
    
        price: {
            type: Number,
            required: [true, 'Please add a product price'],
            min: [0, 'Price cannot be negative'],
        },
    
        category: {
            type: String,
            required: [true, 'Please specify a category (e.g., Electronics, Grocery)'],
        },
    
        stock: {
            type: Number,
            required: [true, 'Please specify the stock amount'],
            default: 0,
        },

        imageUrl: {
            type: String,
            required: [true, 'Please provide an image URL'],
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

const Product = mongoose.model('Product', productSchema);

export default Product;
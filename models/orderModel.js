import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },

        shopId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Shop',
        },

        orderItems: [
            {
                productId: {
                    type: mongoose.Schema.Types.ObjectId,
                    required: true,
                    ref: 'Product',
                },
                name: { type: String, required: true },
                quantity: { type: Number, required: true },
                price: { type: Number, required: true },
            },
        ],

        totalAmount: {
            type: Number,
            required: true,
        },

        status: {
            type: String,
            enum: ['Pending', 'Processing', 'Out for Delivery', 'Delivered', 'Cancelled'],
            default: 'Pending',
        },
    },

    {
        timestamps: true,
    }
);

const Order = mongoose.model('Order', orderSchema);

export default Order;
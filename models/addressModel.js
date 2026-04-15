import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema(
    {
        houseNo: {
            type: String,
        },

        street: {
            type: String,
            required: [true, 'Please add a street or locality'],
        },

        area: {
            type: String,
            required: [true, 'Please add the area or neighborhood'],
        },
        
        city: {
            type: String,
            required: [true, 'Please add the city'],
        },
    
        pincode: {
            type: String,
            required: [true, 'Pincode is strictly required for hyperlocal routing'],
            match: [/^[1-9][0-9]{5}$/, 'Please provide a valid 6-digit Indian PIN code'],
        },
    },

    {
        timestamps: true,
    }
);

const Address = mongoose.model('Address', addressSchema);

export default Address;
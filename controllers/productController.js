import Product from '../models/productModel.js';
import Shop from '../models/shopModel.js';

export const createProduct = async (req, res) => {
    try {
        const shop = await Shop.findOne({ ownerId: req.user._id });

        if (!shop) {
            return res.status(404)
            .json({
                message: 'You must create a shop before adding products.'
            });
        }

        const {
            name,
            description,
            price,
            category,
            stock,
            imageUrl
        } = req.body;

        const product = await Product.create({
            shopId: shop._id,
            name,
            description,
            price,
            category,
            stock,
            imageUrl,
        });

        res.status(201)
        .json(product);
    }
    
    catch (error) {
        res.status(500)
        .json({
            message: error.message
        });
    }
};


export const searchProducts = async (req, res) => {
    try {
        const {
            keyword,
            userPincode,
            userCity 
        } = req.query;

        let query = { isActive: true };
        
        if (keyword && keyword.trim() !== "") {
            query.name = { $regex: keyword, $options: 'i' };
        }

        const products = await Product.find(query).populate({
            path: 'shopId',
            populate: { path: 'addressId', model: 'Address' }
        });

        let sameArea = products.filter(p => p.shopId?.addressId?.pincode === userPincode);
        let sameCity = products.filter(p => 
            p.shopId?.addressId?.pincode !== userPincode && p.shopId?.addressId?.city?.toLowerCase() === userCity?.toLowerCase());
        
        let restOfCountry = products.filter(p => 
            p.shopId?.addressId?.pincode !== userPincode && p.shopId?.addressId?.city?.toLowerCase() !== userCity?.toLowerCase());

        const sortByPrice = (a, b) => a.price - b.price;
    
        sameArea.sort(sortByPrice);
        sameCity.sort(sortByPrice);
        restOfCountry.sort(sortByPrice);

        const finalSortedList = [...sameArea, ...sameCity, ...restOfCountry];

        res.json(finalSortedList);
    }
    
    catch (error) {
        res.status(500)
        .json({
            message: "Search failed"
        });
    }
};
import Cart from "../model/Cart.js";
//add to cart
export const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({
        user: req.user._id,
        items: [{ product: productId, quantity }],
      });
    } else {
      const itemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productId
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ product: productId, quantity });
      }
    }

    await cart.save();
    res.json(cart);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get user cart;

export const getCart=async(req,res)=>{
    try{
        const cart=await Cart.findOne({user:req.user._id}).populate("items.product");
    res.json(cart);
    }
    catch (error) {
    res.status(500).json({ message: error.message });
  }
}

//remove items
export const removeFromCart=async(req,res)=>{
    try{
     const {productId}=req.body;
     let cart=await Cart.findOne({user:req.user._id});
     cart.items=cart.items.filter((item)=>item.product.toString()!=productId);
    
    await cart.save();
    res.json(cart);
    }
    
    catch(errror){
      res.status(500).json({ message:error.message });
    }
}




// update quantity
export const updateCart=async(req,res)=>{
    try{
  const {productId,quantity}=req.body;
  let cart=await Cart.findOne({user:req.user._id});
  const item=cart.items.find((item)=>item.product.toString()==productId);
  if(item)
  {
    item.quantity=quantity;
  }
  await cart.save();
  res.json(cart);
    }
     catch (error) {
    res.status(500).json({ message: error.message });
  }
    
}
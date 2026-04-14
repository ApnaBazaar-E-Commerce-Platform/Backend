// backend/controller/orderController.js
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";

// -----------------------------
// PLACE ORDER
// -----------------------------
export const placeOrder = async (req, res) => {
  try {
    // 1️⃣ Check user
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    // 2️⃣ Get address
    const { address } = req.body;
    if (!address) return res.status(400).json({ message: "Address is required" });

    // 3️⃣ Get user's cart with products populated
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
    if (!cart || cart.items.length === 0)
      return res.status(400).json({ message: "Cart is empty" });

    // 4️⃣ Filter only valid products (prevent NaN totalPrice)
    const validItems = cart.items.filter(
      item => item.product && typeof item.product.price === "number"
    );
    if (validItems.length === 0)
      return res.status(400).json({ message: "No valid products in cart" });

    // 5️⃣ Calculate total price safely
    const totalPrice = validItems.reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    );

    // 6️⃣ Create order
    const order = new Order({
      user: req.user._id,
      items: validItems,
      totalPrice,
      address,
    });

    await order.save();

    // 7️⃣ Clear cart
    cart.items = [];
    await cart.save();

    // 8️⃣ Return success
    res.status(201).json({ message: "Order placed successfully", order });

  } catch (error) {
    console.error("PLACE ORDER ERROR:", error);
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

// -----------------------------
// GET USER ORDERS
// -----------------------------
export const getMyOrders = async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const orders = await Order.find({ user: req.user._id })
      .populate("items.product", "title price"); // populate only title & price

    res.json(orders);
  } catch (error) {
    console.error("GET ORDERS ERROR:", error);
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

// -----------------------------
// ADMIN: GET ALL ORDERS
// -----------------------------
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email") // populate user name & email
      .populate("items.product", "title price"); // populate only product info

    res.json(orders);
  } catch (error) {
    console.error("GET ALL ORDERS ERROR:", error);
    res.status(500).json({ message: "Server error: " + error.message });
  }
};
import express from "express";
import mongoose from "mongoose";
import  productsRoutes from"./routes/ecommerce.routes.js";
import authRoutes from "./routes/authRoutes.js"
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
dotenv.config();

const app=express();
app.use(express.json());
console.log("JWT SECRET:", process.env.JWT_SECRET);
const PORT=process.env.PORT||4000;
const URL=process.env.MongoDBURL;


import cors from "cors";

app.use(cors()); // add this line

console.log("URL:", process.env.MongoDBURL);
const connectDB=async()=>{
    try{
     await mongoose.connect(URL);
     console.log("mongodb connect");
    }
    catch(error)
    {
        console.log(error.message);
     process.exit(1);
    }
}
connectDB();

app.use("/",productsRoutes);
app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);

app.use("/api/cart", cartRoutes);
import orderRoutes from "./routes/orderRoutes.js";

app.use("/api/orders", orderRoutes);

app.listen(PORT,()=>{
    console.log(`server is listening at the port ${PORT}`)
})
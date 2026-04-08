import express from "express";
import{protect} from "../middleware/authMiddleware.js";

const router=express.Router();

router.get("/private",protect,(req,res)=>{
   res.json({
    message: "This is protected data",
    user: req.user,
  }); 
})
export default router;
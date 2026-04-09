const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");

// signup
router.post("/signup", async (req,res)=>{

const {email,password} = req.body;

let existingUser = await User.findOne({email});

if(existingUser){
return res.json({message:"Email already exists"});
}

const hashedPassword = await bcrypt.hash(password,10);

const user = new User({
email,
password:hashedPassword
});

await user.save();

res.json({message:"Signup successful"});
});


// login
router.post("/login", async (req,res)=>{

const {email,password} = req.body;

let user = await User.findOne({email});

if(!user){
return res.json({message:"User not found"});
}

const isMatch = await bcrypt.compare(password,user.password);

if(!isMatch){
return res.json({message:"Wrong password"});
}

res.json({message:"Login successful"});
});

module.exports = router;
const jwt=require("jsonwebtoken");
const bcrypt=require("bcryptjs");
const {MongoClient}=require("mongodb");
const dotenv=require("dotenv");

dotenv.config();
const uri=process.env.MONGODB_URI;
const getAllUsers=(req,res)=>{
    res.send("All users fetched");
};

const signup=(req,res)=>{
    res.send("Signing up");
};

const login=(req,res)=>{
    res.send("Logging in!");
};

const getUserProfile=(req,res)=>{
    res.send("All users fetched");
};

const updateUserProfile=(req,res)=>{
    res.send("All users fetched");
};

const deleteUserProfile=(req,res)=>{
    res.send("All users fetched");
};

module.exports={
    getAllUsers,
    signup,
    login,
    getUserProfile,
    updateUserProfile,
    deleteUserProfile,
}

const jwt=require("jsonwebtoken");
const bcrypt=require("bcryptjs");
const {MongoClient, ReturnDocument}=require("mongodb");
const dotenv=require("dotenv");
var ObjectId=require("mongodb").ObjectId;


dotenv.config();
const uri=process.env.MONGODB_URI;

let client;

async function connectClient(){
    if(!client){
        client = new MongoClient(uri);
        await client.connect();
        console.log("MongoDB client connected successfully");
    }
}
async function getAllUsers(req,res){
    try{
        await connectClient();
        const db=client.db("CodeTrail");
        const usersCollection=db.collection("users");
        const users=await usersCollection.find({}).toArray();
        res.json(users);

    }catch(err){
        console.error("Error while fetching users ",err.message);
        res.status(500).send("server error");
    }
};

async function signup(req,res){
    const{username,password,email}=req.body;
    try{
        await connectClient();
        const db=client.db("CodeTrail");
        const usersCollection=db.collection("users");

        const user=await usersCollection.findOne({username});
        if(user){
            return res.status(400).json({messgae:"User already exists!!"})
        }
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

        const newUser={
            username,
            password:hashedPassword,
            email,
            repositories:[],
            follwedUsers:[],
            starRepos:[]
        }
        const result =await usersCollection.insertOne(newUser);

        const token=jwt.sign({id:result.insertedId},process.env.JWT_SECRET_KEY,{expiresIn:"1h"});
        res.json({token,userId:result.insertedId});
    }catch(err){
        console.error("Error during signup: ",err.message);
        res.status(500).send("server error");
    }
    
}

async function login(req,res){
    const {email,password}=req.body;
    try{
        await connectClient();
        const db=client.db("CodeTrail");
        const usersCollection=db.collection("users");
        const user=await usersCollection.findOne({email});
         if(!user){
            return res.status(400).json({messgae:"Invalid credentials!"})
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
           return res.status(400).json({messgae:"Invalid credentials!"})
        } 
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET_KEY,{expiresIn:"1h"});
        res.json({token,userId:user._id});

    }catch(err){
        console.error("Error during login: ",err.message);
        res.status(500).send("Server error!");
    };
};

async function getUserProfile(req,res){
    const currentID=req.params.id;
    try{
        await connectClient();
        const db=client.db("CodeTrail");
        const usersCollection=db.collection("users");
        const user=await usersCollection.findOne({
            _id:new ObjectId(currentID)
        });
        if(!user){
            return res.status(400).json({messgae:"User not found"});
        }
        res.send(user);

    }catch(err){
        console.error("Error getting a profile: ",err.message);
        res.status(500).send("Server error!");
    };
    
};


async function updateUserProfile(req,res){
   console.log("UPDATE PROFILE ROUTE HIT");
    const currentID=req.params.id;
    const{email,password}=req.body;
    try{
        await connectClient();
        const db=client.db("CodeTrail");
        const usersCollection=db.collection("users");
        let updateFields={};
        if(email){
            updateFields.email=email;
        }
        if(password){
            const salt =await bcrypt.genSalt(10);
            const hashedPassword=await bcrypt.hash(password,salt);
            updateFields.password=hashedPassword;
        }
        if(Object.keys(updateFields).length===0){
            return res.status(400).json({message:"No fields provided to update!"});
        }

        const result= await usersCollection.findOneAndUpdate({
            _id:new ObjectId(currentID),
        },{
            $set:updateFields
        },
    {returnDocument:"after"});
    if(!result){
        return res.status(404).json({message:"User not found!"});
    }
    res.send(result);
    }catch(err){
        console.error("Error updating a profile: ",err.message);
        res.status(500).send("Server error!");
    }
};


async function deleteUserProfile(req,res){
    const currentID=req.params.id;
    try{
        await connectClient();
        const db=client.db("CodeTrail");
        const usersCollection=db.collection("users");
        const result=await usersCollection.deleteOne({
            _id:new ObjectId(currentID),
        });
        if(result.deletedCount==0){
            return res.status(404).json({message:"User not found!"});
        }
        res.json({message:"User profile deleted"});
    }catch(err){
        console.error("Error updating a profile: ",err.message);
        res.status(500).send("Server error!");
    }
};

module.exports={
    getAllUsers,
    signup,
    login,
    getUserProfile,
    updateUserProfile,
    deleteUserProfile,
}

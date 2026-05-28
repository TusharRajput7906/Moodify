const userModel = require("../models/auth.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const blacklistModel = require("../models/blacklist.model");
const redis = require("../config/cache");

async function userRegisterController(req,res){
        const {username, email ,password} = req.body;

        const isUserExist = await userModel.findOne({
            $or:[
                {username:username},
                {email:email}
            ]
        });
        if(isUserExist){
            return res.status(400).json({
                message:"User already exist!"
            })
        }

        const hash = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            username,email,password:hash
        });

        const token = jwt.sign(
            {
                id:user._id,
                email:user.email
            },
            process.env.JWT_SECRET,
        )

        res.cookie("token",token);

        res.status(201).json({
            message:"User Register Successfully",
            user:{
                username:user.username,
                email:user.email,
            }
        })


}

async function userLoginController(req,res){
        const {username, email, password} = req.body;

        const user = await userModel.findOne({
            $or:[
                {username:username},
                {email:email}
            ]
        }).select("+password");
        if(!user){
            return res.status(400).json({
                message:"Invalid Credentials"
            });
        }

        const isPasswordCorrect  = await bcrypt.compare(password,user.password);

        if(!isPasswordCorrect){
            return res.status(401).json({
                message:"Invalid Password"
            })
        }

        const token = jwt.sign(
            {
                id:user._id,
                email:user.email
            },
            process.env.JWT_SECRET,
        )

        res.cookie("token",token);

        res.status(201).json({
            message:"User Login Successfully",
            user:{
                username:user.username,
                email:user.email
            }
        });

}

async function getMeController(req,res){
    try {
        const user = await userModel.findById(req.user.id);
        res.status(200).json({
            message:"User fetch Successfully",
            user
        })
    } catch(err) {
        console.error("GetMe error:", err);
        res.status(500).json({ message: err.message || "Internal Server Error" });
    }
}

async function logoutController(req,res){
    try {
        const token = req.cookies.token;
        res.clearCookie("token");

        if(token) {
            await redis.set(token, Date.now().toString(),"EX",60*60);
        }

        res.status(200).json({
            message:"Logout successfully."
        })
    } catch(err) {
        console.error("Logout error:", err);
        res.status(500).json({ message: err.message || "Internal Server Error" });
    }
}

module.exports = {
    userRegisterController,
    userLoginController,
    getMeController,
    logoutController
}
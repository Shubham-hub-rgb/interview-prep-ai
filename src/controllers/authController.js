const userModel = require("../models/user.models.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const tokenBlacklistModel = require("../models/blacklist.models.js")

/**
 * @name registerUserController
 * @description register a new user, expects username, email and password
 * @access Public
 */
async function registerUserController(req,res) {
    try {
        const {username,email,password} = req.body;

    if(!username || !email || !password)
    {
        return res.status(400).json({
            message: "All Fields are required"
        })
    }

    const isUserAlreadyExist = await userModel.findOne({
        $or: [{username},{email}]
    })

    if(isUserAlreadyExist)
    {
        return res.status(400).json({
            message:"Account alredy exists with this email address or username"
        })
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hash,
    });

    const token = jwt.sign(
        {id:user.id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.cookie("token", token);

    res.status(201).json({
        message:"User registered Succesfully",
        user:{
            id:user._id,
            username: user.username,
            email: user.email
        }
    });

    } catch (error) {
        return res.status(500).json({
            message: `register user ${error}`
        });
    }
}

/**
 * 
 * @name loginUserController 
 * @description  login a user, expects email and password in the request body
 * @access Public 
 */
async function loginUserController(req,res) {
    try {
        const {email,password} = req.body

    if(!email || !password)
    {
        return res.status(400).json({
            message:"Email and Password are required"
        });
    }

    const user = await userModel.findOne({ email });

    if(!user){
        return res.status(400).json({
            message:"Invalid email or password"
        });
    }

    const isPasswordValid = await bcrypt.compare(password,user.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message:"Invalid email or password"
        });
    }

    const token = jwt.sign(
        {id:user.id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token",token)
    res.status(200).json({
        message:"User loggedIn Succesfully",
        user:{
            id:user._id,
            username: user.username,
            email: user.email
        }
    });
    } catch (error) {
        return res.status(500).json({
            message: `Login user error ${error}`
        });
    }
}

/**
 * 
 * @name logoutUserController 
 * @description  clear token from user cookie and add the token in blacklist
 * @access Public 
 */
async function logoutUserController(req,res) {
    try {
        const token = req.cookies.token;

    if(token){
        await tokenBlacklistModel.create({token})
    }

    res.clearCookie("token");

    res.status(200).json({
        message:"User logged out succesfully"
    });

    } catch (error) {
        return res.status(500).json({
            message: `logout user error ${error}`
        });
    }

}

/**
 * @route getMeController
 * @description get the current logged in user details.
 * @access private
 */
async function getMeContoller(req,res) {

    const user = await userModel.findById(req.user.id);

    res.status(200).json({
        message:"User details fetched successfully",
        user:{
            id:user._id,
            username: user.username,
            email:user.email,
        }
    })
}
module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeContoller,
}

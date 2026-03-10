const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const redis = require("../config/cache")



async function register(req, res) {
    const {username, email, password} = req.body

    const isAlreadyExists = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    })

    if(isAlreadyExists) {
        return res.status(400).json({
            message: "User already exists"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign(
        {id: user._id},
        process.env.JWT_SECRET,
        {expiresIn: "3d"}
    )

    res.cookie = ("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user: {
            username: user.username,
            email: user.email
        }
    })
}

async function login(req, res) {
    const {username, email, password} = req.body

    const user = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    }).select("+password")

    if(!user) {
        return res.status(404).json({
            message: "User not found"
        })
    }

    const isValidPassword = await bcrypt.compare(password, user.password)

    if(!isValidPassword) {
        return res.status(401).json({
            message: "Invalid credentials"
        })
    }

    const token = jwt.sign(
        {id: user._id},
        process.env.JWT_SECRET,
        {expiresIn: "3d"}
    )

    res.cookie("token", token)

    res.status(200).json({
        message: "User loggedIn successfully",
        user: {
            username: user.username,
            email: user.email
        }
    })
}

async function logout(req, res) {
    const token = req.cookies.token
    console.log(token)


    res.clearCookie("token")

    await redis.set(token, Date.now().toString(), "EX", 60 * 60)

    res.status(200).json({
        message: "User logout successfully"
    })
}

module.exports = {
    register,
    login,
    logout
}
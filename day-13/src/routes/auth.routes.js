const express = require("express")
const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
/* if we want to create route other than app.js then we want routes */
const authRouter = express.Router() 
const crypto = require("crypto")


authRouter.post("/register",async(req,res) =>{
    const {name , email,password} = req.body
    const isUserAlreadyExist = await userModel.findOne({email})
    if (isUserAlreadyExist){
        return res.status(409).json({
            message:"User already exist , try with another id."
        })
    }
    const hash = crypto.createHash("md5").update(password).digest("hex")
    const user = await userModel.create({
        name,email,password:hash
      })
      /* create token  */
     const token = jwt.sign(
        {
            id:user._id,
            email:user.email
        },
        process.env.JWT_SECRETE ,{expiresIn:"1h"}
     )
    res.cookie("jwt_token",token)
    res.status(201).json({
        message : "user registered successfully.",
        user,
        token
    })

})

authRouter.get("/get-me",async (req,res) =>{
    const token = req.cookies.jwt_token
    const decoded = jwt.verify(token,process.env.JWT_SECRETE)
    const user = await userModel.findById(decoded.id)

    res.json({
        name: user.name,
        email: user.email
    })
})

/*  */
authRouter.post("/protected", async (req , res) =>{
    console.log('Cookies: ', req.cookies)

    res.status(200).json({
        message:"This is a protected route."
    })
    
})
/* login */

authRouter.post("/login", async (req,res) => {
    const {email, password} = req.body
    const user = await userModel.findOne({email})

    if(!user){
        return res.status(404).json({
            message:"Email id is not found "
        })
    }
    const isPasswordExist = user.password === crypto.createHash("md5").update(password).digest("hex")

    if(!isPasswordExist){
        return res.status(401).json({
            message:"invalid password"
        })
    }

    const token = jwt.sign({
        id:user._id,
    },process.env.JWT_SECRETE,{expiresIn:"1h"})

    res.cookie("jwt_token",token)

    res.status(200).json({
        message:"Loged In successfully.."
    })
})

module.exports = authRouter